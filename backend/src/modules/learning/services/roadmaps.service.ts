import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../common/database/prisma.service';
import { CreateRoadmapDto, UpdateRoadmapDto } from '../dto/learning-core.dto';

@Injectable()
export class RoadmapsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.roadmap.findMany({
      include: {
        steps: { orderBy: { order: 'asc' } },
        _count: { select: { enrollments: true, steps: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const roadmap = await this.prisma.roadmap.findUnique({
      where: { id },
      include: {
        steps: {
          orderBy: { order: 'asc' },
          include: { lessons: { orderBy: { order: 'asc' } } },
        },
      },
    });
    if (!roadmap) {
      throw new NotFoundException(`Roadmap #${id} not found.`);
    }
    return roadmap;
  }

  async create(createdById: number, dto: CreateRoadmapDto) {
    const { learningPathId, ...roadmapData } = dto;
    const roadmap = await this.prisma.roadmap.create({
      data: {
        ...roadmapData,
        createdById,
      },
    });

    if (learningPathId) {
      const count = await this.prisma.learningPathRoadmap.count({
        where: { learningPathId },
      });
      await this.prisma.learningPathRoadmap.create({
        data: {
          learningPathId,
          roadmapId: roadmap.id,
          order: count + 1,
        },
      });
    }

    return roadmap;
  }

  update(id: number, dto: UpdateRoadmapDto) {
    return this.prisma.roadmap.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.prisma.roadmap.delete({ where: { id } });
    return { deleted: true, id };
  }
}
