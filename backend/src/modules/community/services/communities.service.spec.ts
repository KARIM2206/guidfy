import { jest } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import { CommunityStatus } from '@prisma/client';
import { PrismaService } from '../../../common/database/prisma.service';
import { CommunitiesService } from './communities.service';

describe('CommunitiesService', () => {
  let service: CommunitiesService;
  let prismaMock: {
    community: { update: jest.Mock };
    adminActionLog: { create: jest.Mock };
  };

  beforeEach(async () => {
    prismaMock = {
      community: { update: jest.fn() },
      adminActionLog: { create: jest.fn() },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CommunitiesService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get<CommunitiesService>(CommunitiesService);
  });

  it('updates community status and writes an admin audit log', async () => {
    prismaMock.community.update.mockResolvedValue({
      id: 3,
      status: CommunityStatus.SUSPENDED,
    });
    prismaMock.adminActionLog.create.mockResolvedValue({ id: 1 });

    const res = await service.updateStatus(3, 1, CommunityStatus.SUSPENDED);

    expect(res.status).toBe(CommunityStatus.SUSPENDED);
    expect(prismaMock.adminActionLog.create).toHaveBeenCalledTimes(1);
  });
});
