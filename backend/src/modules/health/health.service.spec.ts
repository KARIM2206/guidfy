import { jest } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../../common/database/prisma.service';
import { HealthService } from './health.service';

describe('HealthService', () => {
  let service: HealthService;
  let prismaMock: { isHealthy: jest.Mock };

  beforeEach(async () => {
    prismaMock = {
      isHealthy: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        HealthService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get<HealthService>(HealthService);
  });

  it('returns status "ok" when database is healthy', async () => {
    prismaMock.isHealthy.mockResolvedValue(true);

    const result = await service.check();

    expect(result.status).toBe('ok');
    expect(result.database).toBe('connected');
    expect(result.service).toBe('guidfy-backend-nest');
    expect(typeof result.uptimeSeconds).toBe('number');
    expect(result.timestamp).toBeDefined();
  });

  it('returns status "degraded" when database is unreachable', async () => {
    prismaMock.isHealthy.mockResolvedValue(false);

    const result = await service.check();

    expect(result.status).toBe('degraded');
    expect(result.database).toBe('disconnected');
  });
});
