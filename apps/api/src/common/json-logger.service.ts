import { Injectable, LoggerService } from '@nestjs/common';

@Injectable()
export class JsonLoggerService implements LoggerService {
  public log(message: string, context?: string): void {
    process.stdout.write(`${JSON.stringify({ level: 'info', message, context })}\n`);
  }

  public error(message: string, trace?: string, context?: string): void {
    process.stderr.write(`${JSON.stringify({ level: 'error', message, trace, context })}\n`);
  }

  public warn(message: string, context?: string): void {
    process.stdout.write(`${JSON.stringify({ level: 'warn', message, context })}\n`);
  }
}
