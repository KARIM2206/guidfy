import { jest } from '@jest/globals';
import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../../../common/database/prisma.service';
import { LearningPathsService } from './learning-paths.service';

describe('LearningPathsService', () => {
  let service: LearningPathsService;
  let prismaMock: {
    learningPath: {
      findMany: jest.Mock;
      findUnique: jest.Mock;
      create: jest.Mock;
      update: jest.Mock;
      delete: jest.Mock;
    };
  };

  beforeEach(async () => {
    prismaMock = {
      learningPath: {
        findMany: jest.fn(),
        findUnique: jest.fn(),
        create: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        LearningPathsService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get<LearningPathsService>(LearningPathsService);
  });

  it('creates a learning path linked to creator', async () => {
    prismaMock.learningPath.create.mockResolvedValue({
      id: 1,
      title: 'Backend',
      createdById: 10,
    });

    const created = await service.create(10, {
      title: 'Backend',
      description: 'Backend track',
      estimatedDuration: 80,
    });

    expect(created.id).toBe(1);
    expect(prismaMock.learningPath.create).toHaveBeenCalledTimes(1);
  });

  it('throws NotFoundException when learning path does not exist', async () => {
    prismaMock.learningPath.findUnique.mockResolvedValue(null);
    await expect(service.findOne(404)).rejects.toThrow(NotFoundException);
  });
});
