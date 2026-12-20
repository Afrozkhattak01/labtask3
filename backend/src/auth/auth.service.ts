import {
  BadRequestException,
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
import { MoreThan, Not, QueryFailedError, Repository } from 'typeorm';

import { ChangePasswordDto } from './dto/change-password.dto';
import { LoginDto } from './dto/login.dto';
import { SignupDto } from './dto/signup.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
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
    const passwordHash = await this.hashPassword(data.password);

    try {
      const user = await this.userRepository.save(
        this.userRepository.create({
          name: data.name,
          email: data.email.toLowerCase(),
          passwordHash,
        }),
      );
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

  /** The parts of a user that are safe to send to the browser. */
  toProfile({ id, name, email, role }: User) {
    return { id, name, email, role };
  }

  async updateProfile(user: User, { name }: UpdateProfileDto) {
    await this.userRepository.update(user.id, { name });
    return this.toProfile({ ...user, name });
  }

  async changePassword(
    user: User,
    data: ChangePasswordDto,
    authorization: string,
  ) {
    if (!(await this.passwordMatches(data.currentPassword, user))) {
      throw new BadRequestException('Your current password is not correct');
    }

    await this.userRepository.update(user.id, {
      passwordHash: await this.hashPassword(data.newPassword),
    });
    // Anyone else who was logged in to this account has to log in again.
    await this.sessionRepository.delete({
      userId: user.id,
      tokenHash: Not(this.hashToken(this.readToken(authorization)!)),
    });
    return { message: 'Password changed successfully' };
  }

  private async createSession(user: User) {
    const token = randomBytes(32).toString('hex');
    await this.sessionRepository.insert({
      tokenHash: this.hashToken(token),
      userId: user.id,
      expiresAt: new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000),
    });
    return { token, user: this.toProfile(user) };
  }

  private async hashPassword(password: string) {
    const salt = randomBytes(16).toString('hex');
    const hash = await scrypt(password, salt, 64);
    return `${salt}:${hash.toString('hex')}`;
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
