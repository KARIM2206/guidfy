import { jest } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../../../common/database/prisma.service';
import { RealtimeService } from '../realtime/realtime.service';
import { NotificationsService } from './notifications.service';

describe('NotificationsService', () => {
  let service: NotificationsService;
  let prismaMock: { notification: { create: jest.Mock } };
  let realtimeMock: { emitToUser: jest.Mock };

  beforeEach(async () => {
    prismaMock = { notification: { create: jest.fn() } };
    realtimeMock = { emitToUser: jest.fn() };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        NotificationsService,
        { provide: PrismaService, useValue: prismaMock },
        { provide: RealtimeService, useValue: realtimeMock },
      ],
    }).compile();

    service = module.get<NotificationsService>(NotificationsService);
  });

  it('persists a notification and emits it via Socket.IO room', async () => {
    const saved = { id: 1, userId: 7, message: 'Hello!', type: 'SYSTEM' };
    prismaMock.notification.create.mockResolvedValue(saved);

    const res = await service.create({
      userId: 7,
      message: 'Hello!',
      type: 'SYSTEM',
    });

    expect(res).toEqual(saved);
    expect(realtimeMock.emitToUser).toHaveBeenCalledWith(
      7,
      'new_notification',
      saved,
    );
  });
});
