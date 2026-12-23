import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { JsonLogger } from './json-logger.service';

@Injectable()
export class RequestLoggingInterceptor implements NestInterceptor {
  constructor(private readonly logger: JsonLogger) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const http = context.switchToHttp();
    const req = http.getRequest<Request>();
    const res = http.getResponse<Response>();
    const start = Date.now();
    const { method, originalUrl } = req;
    const requestId = req.requestId;

    this.logger.log('request.start', {
      context: 'HTTP',
      requestId,
      method,
      url: originalUrl,
    });

    return next.handle().pipe(
      tap({
        next: () => {
          this.logger.log('request.complete', {
            context: 'HTTP',
            requestId,
            method,
            url: originalUrl,
            statusCode: res.statusCode,
            durationMs: Date.now() - start,
          });
        },
        error: (err: unknown) => {
          const error = err as { status?: number; message?: string; name?: string };
          this.logger.error('request.error', {
            context: 'HTTP',
            requestId,
            method,
            url: originalUrl,
            statusCode: error?.status ?? res.statusCode ?? 500,
            durationMs: Date.now() - start,
            errorName: error?.name,
            errorMessage: error?.message,
          });
        },
      }),
    );
  }
}
