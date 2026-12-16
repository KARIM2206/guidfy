import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../common/database/prisma.service';
import {
  CreateLearningPathDto,
  UpdateLearningPathDto,
} from '../dto/learning-core.dto';

@Injectable()
export class LearningPathsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.learningPath.findMany({
      include: {
        roadmaps: { include: { roadmap: true }, orderBy: { order: 'asc' } },
        _count: { select: { enrollments: true, projects: true, jobsList: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const path = await this.prisma.learningPath.findUnique({
      where: { id },
      include: {
        roadmaps: { include: { roadmap: true }, orderBy: { order: 'asc' } },
        projects: true,
        jobsList: true,
      },
    });
    if (!path) {
      throw new NotFoundException(`LearningPath #${id} not found.`);
    }
    return path;
  }

  create(createdById: number, dto: CreateLearningPathDto) {
    return this.prisma.learningPath.create({
      data: {
        title: dto.title,
        description: dto.description,
        estimatedDuration: dto.estimatedDuration,
        isPublished: dto.isPublished ?? false,
        image: dto.image,
        createdById,
      },
    });
  }

  update(id: number, dto: UpdateLearningPathDto) {
    return this.prisma.learningPath.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.prisma.learningPath.delete({ where: { id } });
    return { deleted: true, id };
  }
}
