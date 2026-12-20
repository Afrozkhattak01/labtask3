import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  createHash,
  randomBytes,
  scrypt as scryptCallback,
  timingSafeEqual,
} from 'node:crypto';
import { promisify } from 'node:util';
import { MoreThan, QueryFailedError, Repository } from 'typeorm';

import { LoginDto } from './dto/login.dto';
import { SignupDto } from './dto/signup.dto';
import { Session } from './session.entity';
import { User } from './user.entity';

const scrypt = promisify<string, string, number, Buffer>(scryptCallback);
const SESSION_DAYS = 7;
const UNIQUE_VIOLATION = '23505';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Session)
    private readonly sessionRepository: Repository<Session>,
  ) {}

  async signup(data: SignupDto) {
    const salt = randomBytes(16).toString('hex');
    const hash = await scrypt(data.password, salt, 64);

    try {
      const user = await this.userRepository.save({
        name: data.name,
        email: data.email.toLowerCase(),
        passwordHash: `${salt}:${hash.toString('hex')}`,
      });
      return await this.createSession(user);
    } catch (error) {
      if (
        error instanceof QueryFailedError &&
        error.driverError.code === UNIQUE_VIOLATION
      ) {
        throw new ConflictException('An account with this email already exists');
      }
      throw error;
    }
  }

  async login(data: LoginDto) {
    const user = await this.userRepository.findOneBy({
      email: data.email.toLowerCase(),
    });

    if (!user || !(await this.passwordMatches(data.password, user))) {
      throw new UnauthorizedException('Invalid email or password');
    }

    return this.createSession(user);
  }

  async logout(authorization?: string) {
    const token = this.readToken(authorization);
    if (token) {
      await this.sessionRepository.delete({ tokenHash: this.hashToken(token) });
    }
    return { message: 'Logged out successfully' };
  }

  /** Returns null for guests; rejects a token that is invalid or expired. */
  async getOptionalUser(authorization?: string): Promise<User | null> {
    if (!authorization) {
      return null;
    }

    const token = this.readToken(authorization);
    const session =
      token &&
      (await this.sessionRepository.findOne({
        where: {
          tokenHash: this.hashToken(token),
          expiresAt: MoreThan(new Date()),
        },
        relations: { user: true },
      }));

    if (!session) {
      throw new UnauthorizedException('Your session has expired');
    }
    return session.user;
  }

  private async createSession(user: User) {
    const token = randomBytes(32).toString('hex');
    await this.sessionRepository.insert({
      tokenHash: this.hashToken(token),
      userId: user.id,
      expiresAt: new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000),
    });
    return { token, user: { id: user.id, name: user.name, email: user.email } };
  }

  private async passwordMatches(password: string, user: User) {
    const [salt, storedHash] = user.passwordHash.split(':');
    const hash = await scrypt(password, salt, 64);
    return timingSafeEqual(hash, Buffer.from(storedHash, 'hex'));
  }

  private readToken(authorization?: string) {
    return authorization?.match(/^Bearer (.+)$/)?.[1];
  }

  private hashToken(token: string) {
    return createHash('sha256').update(token).digest('hex');
  }
}
