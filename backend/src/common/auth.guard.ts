import {
  CanActivate,
  createParamDecorator,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

import { AuthService } from '../auth/auth.service';
import { User } from '../auth/user.entity';

/** Allows any logged-in user, and makes them available as @CurrentUser(). */
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly authService: AuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const user = await this.authService.getOptionalUser(
      request.headers.authorization,
    );

    if (!user) {
      throw new UnauthorizedException('Log in to continue');
    }
    this.checkRole(user);
    request.user = user;
    return true;
  }

  protected checkRole(_user: User): void {}
}

@Injectable()
export class AdminGuard extends AuthGuard {
  constructor(authService: AuthService) {
    super(authService);
  }

  protected override checkRole(user: User): void {
    if (user.role !== 'admin') {
      throw new ForbiddenException('Only an admin can do this');
    }
  }
}

export const CurrentUser = createParamDecorator(
  (_data: unknown, context: ExecutionContext): User =>
    context.switchToHttp().getRequest().user,
);
