import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../common/database/prisma.service';
import { CreateStepDto, UpdateStepDto } from '../dto/learning-core.dto';

@Injectable()
export class StepsService {
  constructor(private readonly prisma: PrismaService) {}

  findByRoadmap(roadmapId: number) {
    return this.prisma.step.findMany({
      where: { roadmapId },
      include: { lessons: { orderBy: { order: 'asc' } } },
      orderBy: { order: 'asc' },
    });
  }

  async findOne(id: number) {
    const step = await this.prisma.step.findUnique({
      where: { id },
      include: { lessons: { orderBy: { order: 'asc' } } },
    });
    if (!step) {
      throw new NotFoundException(`Step #${id} not found.`);
    }
    return step;
  }

  create(dto: CreateStepDto) {
    return this.prisma.step.create({
      data: {
        title: dto.title,
        description: dto.description,
        order: dto.order,
        roadmapId: dto.roadmapId,
        skills: dto.skills ?? [],
      },
    });
  }

  update(id: number, dto: UpdateStepDto) {
    return this.prisma.step.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.prisma.step.delete({ where: { id } });
    return { deleted: true, id };
  }
}
