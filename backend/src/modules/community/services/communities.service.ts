import { Injectable, NotFoundException } from '@nestjs/common';
import { CommunityStatus } from '@prisma/client';
import { PrismaService } from '../../../common/database/prisma.service';
import { CreateCommunityDto } from '../dto/community.dto';

@Injectable()
export class CommunitiesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.community.findMany({
      include: {
        _count: { select: { members: true, posts: true, questions: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const community = await this.prisma.community.findUnique({
      where: { id },
      include: {
        _count: { select: { members: true, posts: true, questions: true } },
      },
    });
    if (!community) {
      throw new NotFoundException(`Community #${id} not found.`);
    }
    return community;
  }

  create(createdById: number, dto: CreateCommunityDto) {
    return this.prisma.community.create({
      data: {
        name: dto.name,
        slug: dto.slug,
        description: dto.description,
        icon: dto.icon,
        color: dto.color,
        createdById,
        members: { connect: { id: createdById } },
      },
    });
  }

  async join(communityId: number, userId: number) {
    await this.findOne(communityId);
    return this.prisma.community.update({
      where: { id: communityId },
      data: { members: { connect: { id: userId } } },
    });
  }

  async leave(communityId: number, userId: number) {
    await this.findOne(communityId);
    return this.prisma.community.update({
      where: { id: communityId },
      data: { members: { disconnect: { id: userId } } },
    });
  }

  async updateStatus(
    communityId: number,
    adminId: number,
    status: CommunityStatus,
  ) {
    const updated = await this.prisma.community.update({
      where: { id: communityId },
      data: { status },
    });

    await this.prisma.adminActionLog.create({
      data: {
        adminId,
        action: `SET_COMMUNITY_${status}`,
        targetType: 'COMMUNITY',
        targetId: String(communityId),
      },
    });

    return updated;
  }
}
