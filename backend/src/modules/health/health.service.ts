import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/database/prisma.service';
import { HealthCheckResponseDto } from './dto/health-response.dto';

@Injectable()
export class HealthService {
  constructor(private readonly prisma: PrismaService) {}

  async check(): Promise<HealthCheckResponseDto> {
    const dbHealthy = await this.prisma.isHealthy();

    return {
      status: dbHealthy ? 'ok' : 'degraded',
      service: 'guidfy-backend-nest',
      database: dbHealthy ? 'connected' : 'disconnected',
      uptimeSeconds: Number(process.uptime().toFixed(2)),
      timestamp: new Date().toISOString(),
    };
  }
}
