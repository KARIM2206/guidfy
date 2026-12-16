import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../common/database/prisma.service';
import { CreateReportDto, ResolveReportDto } from '../dto/community.dto';

@Injectable()
export class ReportsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(status?: string) {
    return this.prisma.communityReport.findMany({
      where: status ? { status } : undefined,
      include: {
        reporter: { select: { id: true, name: true, email: true } },
        community: { select: { id: true, name: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  create(reporterId: number, dto: CreateReportDto) {
    return this.prisma.communityReport.create({
      data: {
        reporterId,
        communityId: dto.communityId,
        targetType: dto.targetType,
        targetId: dto.targetId,
        reason: dto.reason,
        description: dto.description,
      },
    });
  }

  async resolve(reportId: number, adminId: number, dto: ResolveReportDto) {
    const updated = await this.prisma.communityReport.update({
      where: { id: reportId },
      data: {
        status: dto.status,
        notes: dto.notes,
        resolvedById: adminId,
        resolvedAt: new Date(),
      },
    });

    await this.prisma.adminActionLog.create({
      data: {
        adminId,
        action: `REPORT_${dto.status}`,
        targetType: 'REPORT',
        targetId: String(reportId),
      },
    });

    return updated;
  }
}
