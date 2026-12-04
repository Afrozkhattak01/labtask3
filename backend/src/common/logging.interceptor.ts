
import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable, tap } from 'rxjs';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    console.log('Before request handling');

    const now = Date.now();

    return next.handle().pipe(
      tap(() => {
        console.log(`After request handling: ${Date.now() - now}ms`);
      }),
    );
  }
}
