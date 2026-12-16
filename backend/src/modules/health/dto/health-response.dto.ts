import { ApiProperty } from '@nestjs/swagger';

export class HealthCheckResponseDto {
  @ApiProperty({ example: 'ok', enum: ['ok', 'degraded'] })
  status!: 'ok' | 'degraded';

  @ApiProperty({ example: 'guidfy-backend-nest' })
  service!: string;

  @ApiProperty({ example: 'connected', enum: ['connected', 'disconnected'] })
  database!: 'connected' | 'disconnected';

  @ApiProperty({ example: 123.45, description: 'Process uptime in seconds' })
  uptimeSeconds!: number;

  @ApiProperty({ example: '2026-12-16T14:00:00.000Z' })
  timestamp!: string;
}
