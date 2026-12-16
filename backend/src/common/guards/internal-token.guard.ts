import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';

@Injectable()
export class InternalTokenGuard implements CanActivate {
  constructor(private readonly configService: ConfigService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const providedToken = request.headers['x-internal-token'];
    const expectedToken = this.configService.get<string>('internalApiToken');

    if (!expectedToken || providedToken !== expectedToken) {
      throw new UnauthorizedException('Invalid or missing internal API token.');
    }

    return true;
  }
}
