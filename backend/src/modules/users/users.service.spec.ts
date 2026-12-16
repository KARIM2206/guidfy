import { jest } from '@jest/globals';
import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../../common/database/prisma.service';
import { UsersService } from './users.service';

describe('UsersService', () => {
  let service: UsersService;
  let prismaMock: {
    user: { findUnique: jest.Mock; update: jest.Mock };
    userStats: { findUnique: jest.Mock };
  };

  beforeEach(async () => {
    prismaMock = {
      user: { findUnique: jest.fn(), update: jest.fn() },
      userStats: { findUnique: jest.fn() },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('throws NotFoundException when user profile does not exist', async () => {
    prismaMock.user.findUnique.mockResolvedValue(null);
    await expect(service.getUserProfile(999)).rejects.toThrow(NotFoundException);
  });

  it('returns default stats when userStats row is absent', async () => {
    prismaMock.userStats.findUnique.mockResolvedValue(null);
    const stats = await service.getStats(7);
    expect(stats).toEqual({ userId: 7, totalLessons: 0, totalQuizzes: 0, xp: 0 });
  });
});
