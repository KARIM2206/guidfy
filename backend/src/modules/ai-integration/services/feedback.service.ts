import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../common/database/prisma.service';
import { JobFeedbackDto } from '../dto/ai-integration.dto';

@Injectable()
export class FeedbackService {
  constructor(private readonly prisma: PrismaService) {}

  recordJobFeedback(userId: number, dto: JobFeedbackDto) {
    return this.prisma.jobRecommendationFeedback.create({
      data: {
        userId,
        jobId: dto.jobId,
        action: dto.action,
        score: dto.score,
        skillOverlap: dto.skillOverlap,
        label: dto.label,
      },
    });
  }

  async getSummary() {
    const [totalFeedbacks, positiveFeedbacks] = await Promise.all([
      this.prisma.jobRecommendationFeedback.count(),
      this.prisma.jobRecommendationFeedback.count({
        where: { action: { in: ['APPLY', 'SAVE'] } },
      }),
    ]);

    return {
      totalFeedbacks,
      positiveFeedbacks,
      positiveRate:
        totalFeedbacks > 0
          ? Number(((positiveFeedbacks / totalFeedbacks) * 100).toFixed(2))
          : 0,
    };
  }
}
