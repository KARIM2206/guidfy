import { Injectable } from '@nestjs/common';
import { JobStatus } from '@prisma/client';
import { PrismaService } from '../../../common/database/prisma.service';
import { N8nImportJobDto } from '../dto/ai-integration.dto';

@Injectable()
export class N8nService {
  constructor(private readonly prisma: PrismaService) {}

  importJob(dto: N8nImportJobDto) {
    return this.prisma.job.upsert({
      where: { externalId: dto.externalId },
      update: {
        title: dto.title,
        description: dto.description,
        company: dto.company,
        location: dto.location,
        skills: dto.skills ?? [],
        applyLink: dto.applyLink,
        scrapedAt: new Date(),
      },
      create: {
        externalId: dto.externalId,
        title: dto.title,
        description: dto.description,
        company: dto.company,
        location: dto.location,
        jobType: dto.jobType,
        status: dto.status ?? JobStatus.PUBLISHED,
        learningPathId: dto.learningPathId,
        createdById: dto.createdById,
        source: dto.source ?? 'n8n',
        skills: dto.skills ?? [],
        applyLink: dto.applyLink,
      },
    });
  }
}
