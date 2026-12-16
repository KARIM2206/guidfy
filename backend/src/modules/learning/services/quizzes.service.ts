import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../common/database/prisma.service';
import { CreateQuizDto, SubmitQuizDto } from '../dto/learning-assessments.dto';

@Injectable()
export class QuizzesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.quiz.findMany({
      include: { questions: { include: { options: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const quiz = await this.prisma.quiz.findUnique({
      where: { id },
      include: { questions: { include: { options: true } } },
    });
    if (!quiz) {
      throw new NotFoundException(`Quiz #${id} not found.`);
    }
    return quiz;
  }

  create(dto: CreateQuizDto) {
    return this.prisma.quiz.create({
      data: {
        title: dto.title,
        lessonId: dto.lessonId,
        timeLimit: dto.timeLimit,
        passingScore: dto.passingScore ?? 70,
        questions: dto.questions
          ? {
              create: dto.questions.map((q) => ({
                question: q.question,
                options: { create: q.options },
              })),
            }
          : undefined,
      },
      include: { questions: { include: { options: true } } },
    });
  }

  async submitAttempt(userId: number, quizId: number, dto: SubmitQuizDto) {
    const quiz = await this.findOne(quizId);
    const totalQuestions = quiz.questions.length;
    let correctCount = 0;

    for (const question of quiz.questions) {
      const answer = dto.answers.find((a) => a.questionId === question.id);
      if (!answer) continue;
      const chosen = question.options.find((o) => o.id === answer.optionId);
      if (chosen?.isCorrect) {
        correctCount += 1;
      }
    }

    const score =
      totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
    const passed = score >= (quiz.passingScore ?? 70);

    return this.prisma.quizAttempt.create({
      data: { userId, quizId, score, passed },
    });
  }

  async remove(id: number) {
    await this.prisma.quiz.delete({ where: { id } });
    return { deleted: true, id };
  }
}
