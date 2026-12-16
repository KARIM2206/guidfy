import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../common/database/prisma.service';

@Injectable()
export class CareerReportService {
  constructor(private readonly prisma: PrismaService) {}

  async generateReport(userId: number) {
    const [user, enrollments, quizAttempts, applications, recommendations] =
      await Promise.all([
        this.prisma.user.findUnique({
          where: { id: userId },
          select: {
            id: true,
            name: true,
            email: true,
            title: true,
            experienceYears: true,
          },
        }),
        this.prisma.userLearningPath.findMany({
          where: { userId },
          include: { learningPath: { select: { id: true, title: true } } },
        }),
        this.prisma.quizAttempt.findMany({
          where: { userId },
          orderBy: { createdAt: 'desc' },
        }),
        this.prisma.jobApplication.findMany({
          where: { userId },
          include: { job: { select: { id: true, title: true, company: true } } },
        }),
        this.prisma.learningPathRecommendation.findMany({
          where: { userId },
          orderBy: { createdAt: 'desc' },
          take: 3,
        }),
      ]);

    const averageQuizScore =
      quizAttempts.length > 0
        ? Math.round(
            quizAttempts.reduce((acc, a) => acc + a.score, 0) /
              quizAttempts.length,
          )
        : 0;

    return {
      generatedAt: new Date().toISOString(),
      user,
      metrics: {
        enrolledLearningPaths: enrollments.length,
        totalQuizAttempts: quizAttempts.length,
        averageQuizScore,
        totalJobApplications: applications.length,
      },
      enrollments,
      recentApplications: applications.slice(0, 5),
      latestRecommendations: recommendations,
    };
  }
}
