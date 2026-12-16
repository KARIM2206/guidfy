import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../common/database/prisma.service';

@Injectable()
export class StudentService {
  constructor(private readonly prisma: PrismaService) {}

  getDashboard(userId: number) {
    return Promise.all([
      this.prisma.userLearningPath.findMany({
        where: { userId },
        include: { learningPath: true },
      }),
      this.prisma.userRoadmapProgress.findMany({
        where: { userId },
        include: { roadmap: true },
      }),
      this.prisma.quizAttempt.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
        take: 10,
      }),
    ]).then(([enrolledPaths, roadmapProgress, recentQuizAttempts]) => ({
      enrolledPaths,
      roadmapProgress,
      recentQuizAttempts,
    }));
  }

  enrollInLearningPath(userId: number, learningPathId: number) {
    return this.prisma.userLearningPath.upsert({
      where: { userId_learningPathId: { userId, learningPathId } },
      update: {},
      create: { userId, learningPathId },
    });
  }

  completeLesson(userId: number, lessonId: number) {
    return this.prisma.userLessonProgress.upsert({
      where: { userId_lessonId: { userId, lessonId } },
      update: { completed: true, completedAt: new Date() },
      create: { userId, lessonId, completed: true, completedAt: new Date() },
    });
  }
}
