import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../common/database/prisma.service';
import {
  CreateProjectDto,
  UpdateProjectDto,
} from '../dto/learning-assessments.dto';

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(learningPathId?: number) {
    return this.prisma.project.findMany({
      where: learningPathId ? { learningPathId } : undefined,
      include: { _count: { select: { views: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const project = await this.prisma.project.findUnique({
      where: { id },
      include: { learningPath: true, _count: { select: { views: true } } },
    });
    if (!project) {
      throw new NotFoundException(`Project #${id} not found.`);
    }
    return project;
  }

  create(createdById: number, dto: CreateProjectDto) {
    return this.prisma.project.create({
      data: {
        title: dto.title,
        description: dto.description,
        learningPathId: dto.learningPathId,
        technologies: dto.technologies ?? [],
        githubUrl: dto.githubUrl,
        status: dto.status,
        createdById,
      },
    });
  }

  update(id: number, dto: UpdateProjectDto) {
    return this.prisma.project.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    await this.prisma.project.delete({ where: { id } });
    return { deleted: true, id };
  }
}
