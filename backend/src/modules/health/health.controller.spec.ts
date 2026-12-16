import { jest } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import { HealthController } from './health.controller';
import { HealthService } from './health.service';

describe('HealthController', () => {
  let controller: HealthController;
  let healthServiceMock: { check: jest.Mock };

  beforeEach(async () => {
    healthServiceMock = {
      check: jest.fn().mockResolvedValue({
        status: 'ok',
        service: 'guidfy-backend-nest',
        database: 'connected',
        uptimeSeconds: 12.5,
        timestamp: '2026-12-16T14:00:00.000Z',
      }),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [HealthController],
      providers: [{ provide: HealthService, useValue: healthServiceMock }],
    }).compile();

    controller = module.get<HealthController>(HealthController);
  });

  it('delegates to HealthService.check()', async () => {
    const result = await controller.getHealth();

    expect(healthServiceMock.check).toHaveBeenCalledTimes(1);
    expect(result.status).toBe('ok');
    expect(result.database).toBe('connected');
  });
});
