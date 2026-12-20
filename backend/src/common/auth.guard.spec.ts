import {
  ExecutionContext,
  ForbiddenException,
  UnauthorizedException,
} from '@nestjs/common';

import { AuthService } from '../auth/auth.service';
import { AdminGuard, AuthGuard } from './auth.guard';

const contextFor = (request: object) =>
  ({
    switchToHttp: () => ({ getRequest: () => request }),
  }) as unknown as ExecutionContext;

const authServiceReturning = (user: object | null) =>
  ({ getOptionalUser: async () => user }) as unknown as AuthService;

describe('AuthGuard and AdminGuard', () => {
  it('reject a visitor who is not logged in', async () => {
    const context = contextFor({ headers: {} });
    const service = authServiceReturning(null);

    await expect(new AuthGuard(service).canActivate(context)).rejects.toThrow(
      UnauthorizedException,
    );
    await expect(new AdminGuard(service).canActivate(context)).rejects.toThrow(
      UnauthorizedException,
    );
  });

  it('let a customer past AuthGuard but not AdminGuard', async () => {
    const user = { id: 1, role: 'customer' };
    const request = { headers: {}, user: undefined };
    const service = authServiceReturning(user);

    expect(await new AuthGuard(service).canActivate(contextFor(request))).toBe(
      true,
    );
    expect(request.user).toBe(user);
    await expect(
      new AdminGuard(service).canActivate(contextFor(request)),
    ).rejects.toThrow(ForbiddenException);
  });

  it('let an admin past AdminGuard', async () => {
    const service = authServiceReturning({ id: 1, role: 'admin' });

    expect(
      await new AdminGuard(service).canActivate(contextFor({ headers: {} })),
    ).toBe(true);
  });
});
