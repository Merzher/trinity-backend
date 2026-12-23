import { ConsoleLogger, Injectable, LogLevel } from '@nestjs/common';

type LogPayload = {
  timestamp: string;
  level: string;
  context?: string;
  message: unknown;
  requestId?: string;
  stack?: string;
  [key: string]: unknown;
};

@Injectable()
export class JsonLogger extends ConsoleLogger {
  private format(
    level: string,
    message: unknown,
    optionalParams: unknown[],
  ): string {
    let context = this.context;
    let requestId: string | undefined;
    let stack: string | undefined;
    let meta: Record<string, unknown> = {};

    for (const param of optionalParams) {
      if (typeof param === 'string' && !context) {
        context = param;
      } else if (typeof param === 'string' && !stack && level === 'error') {
        stack = param;
      } else if (param instanceof Error) {
        stack = param.stack;
        if (!context) context = param.name;
      } else if (param && typeof param === 'object') {
        const obj = param as Record<string, unknown>;
        if (typeof obj.requestId === 'string') requestId = obj.requestId;
        if (typeof obj.context === 'string') context = obj.context;
        if (typeof obj.stack === 'string') stack = obj.stack;
        meta = { ...meta, ...obj };
      }
    }

    const payload: LogPayload = {
      timestamp: new Date().toISOString(),
      level,
      message,
    };
    if (context) payload.context = context;
    if (requestId) payload.requestId = requestId;
    if (stack) payload.stack = stack;
    for (const [k, v] of Object.entries(meta)) {
      if (!['requestId', 'context', 'stack'].includes(k)) payload[k] = v;
    }
    return JSON.stringify(payload);
  }

  override log(message: unknown, ...optionalParams: unknown[]): void {
    process.stdout.write(this.format('log', message, optionalParams) + '\n');
  }

  override error(message: unknown, ...optionalParams: unknown[]): void {
    process.stderr.write(this.format('error', message, optionalParams) + '\n');
  }

  override warn(message: unknown, ...optionalParams: unknown[]): void {
    process.stdout.write(this.format('warn', message, optionalParams) + '\n');
  }

  override debug(message: unknown, ...optionalParams: unknown[]): void {
    process.stdout.write(this.format('debug', message, optionalParams) + '\n');
  }

  override verbose(message: unknown, ...optionalParams: unknown[]): void {
    process.stdout.write(this.format('verbose', message, optionalParams) + '\n');
  }

  override fatal(message: unknown, ...optionalParams: unknown[]): void {
    process.stderr.write(this.format('fatal', message, optionalParams) + '\n');
  }

  override setLogLevels(_levels: LogLevel[]): void {
    // no-op; keep simple structured logger
  }
}
