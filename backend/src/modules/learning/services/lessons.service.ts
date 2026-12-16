import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../common/database/prisma.service';
import { CreateLessonDto, UpdateLessonDto } from '../dto/learning-core.dto';

@Injectable()
export class LessonsService {
  constructor(private readonly prisma: PrismaService) {}

  findByStep(stepId: number) {
    return this.prisma.lesson.findMany({
      where: { stepId },
      include: { video: true, article: true, quiz: true },
      orderBy: { order: 'asc' },
    });
  }

  async findOne(id: number) {
    const lesson = await this.prisma.lesson.findUnique({
      where: { id },
      include: { video: true, article: true, quiz: true },
    });
    if (!lesson) {
      throw new NotFoundException(`Lesson #${id} not found.`);
    }
    return lesson;
  }

  create(dto: CreateLessonDto) {
    return this.prisma.lesson.create({
      data: {
        title: dto.title,
        description: dto.description,
        type: dto.type,
        order: dto.order,
        duration: dto.duration,
        stepId: dto.stepId,
        skills: dto.skills ?? [],
      },
    });
  }

  update(id: number, dto: UpdateLessonDto) {
    return this.prisma.lesson.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.prisma.lesson.delete({ where: { id } });
    return { deleted: true, id };
  }
}
