import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Prisma } from '@prisma/client';
import axios from 'axios';
import { PrismaService } from '../../../common/database/prisma.service';
import { RecommendPathDto } from '../dto/ai-integration.dto';

@Injectable()
export class RecommendationsService {
  private readonly logger = new Logger(RecommendationsService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
  ) {}

  async recommendLearningPath(userId: number, dto: RecommendPathDto) {
    const aiUrl = this.configService.get<string>('aiServiceUrl');
    let recommendedPath = dto.interest;
    let confidence = 0.75;
    let topPaths: unknown[] = [{ path: dto.interest, confidence }];

    if (aiUrl) {
      try {
        const response = await axios.post(
          `${aiUrl}/recommend-path`,
          dto,
          { timeout: 5000 },
        );
        if (response.data?.recommendedPath) {
          recommendedPath = response.data.recommendedPath;
          confidence = response.data.confidence ?? confidence;
          topPaths = response.data.topPaths ?? topPaths;
        }
      } catch (err) {
        this.logger.warn(
          `AI service unavailable, falling back to interest-based recommendation: ${(err as Error).message}`,
        );
      }
    }

    const matchedPath = await this.prisma.learningPath.findFirst({
      where: { title: { contains: recommendedPath } },
      select: { id: true },
    });

    return this.prisma.learningPathRecommendation.create({
      data: {
        userId,
        experience: dto.experience,
        skills: dto.skills,
        interest: dto.interest,
        hoursPerDay: dto.hoursPerDay,
        targetGoal: dto.targetGoal,
        recommendedPath,
        confidence,
        topPaths: topPaths as Prisma.InputJsonValue,
        learningPathId: matchedPath?.id ?? null,
      },
    });
  }

  getHistory(userId: number) {
    return this.prisma.learningPathRecommendation.findMany({
      where: { userId },
      include: { learningPath: true },
      orderBy: { createdAt: 'desc' },
    });
  }
}
