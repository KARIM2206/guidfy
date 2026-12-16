import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ApplicationStatus, JobStatus } from '@prisma/client';
import { PrismaService } from '../../common/database/prisma.service';
import { ApplyJobDto, CreateJobDto, UpdateJobDto } from './dto/jobs.dto';

@Injectable()
export class JobsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(filters?: { learningPathId?: number; status?: JobStatus }) {
    return this.prisma.job.findMany({
      where: {
        ...(filters?.learningPathId
          ? { learningPathId: filters.learningPathId }
          : {}),
        ...(filters?.status ? { status: filters.status } : {}),
      },
      include: {
        learningPath: { select: { id: true, title: true } },
        _count: { select: { applications: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const job = await this.prisma.job.findUnique({
      where: { id },
      include: {
        learningPath: { select: { id: true, title: true } },
        _count: { select: { applications: true } },
      },
    });
    if (!job) {
      throw new NotFoundException(`Job #${id} not found.`);
    }
    return job;
  }

  create(createdById: number, dto: CreateJobDto) {
    return this.prisma.job.create({
      data: {
        title: dto.title,
        description: dto.description,
        company: dto.company,
        location: dto.location,
        salary: dto.salary,
        jobType: dto.jobType,
        status: dto.status ?? JobStatus.PUBLISHED,
        learningPathId: dto.learningPathId,
        skills: dto.skills ?? [],
        experienceLevel: dto.experienceLevel,
        applyLink: dto.applyLink,
        isFeatured: dto.isFeatured ?? false,
        createdById,
      },
    });
  }

  update(id: number, dto: UpdateJobDto) {
    return this.prisma.job.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    await this.prisma.job.delete({ where: { id } });
    return { deleted: true, id };
  }

  async apply(userId: number, jobId: number, dto: ApplyJobDto) {
    await this.findOne(jobId);

    const existing = await this.prisma.jobApplication.findUnique({
      where: { jobId_userId: { jobId, userId } },
    });
    if (existing) {
      throw new ConflictException('You have already applied to this job.');
    }

    return this.prisma.jobApplication.create({
      data: {
        jobId,
        userId,
        cvUrl: dto.cvUrl,
        coverLetter: dto.coverLetter,
      },
    });
  }

  getApplications(jobId: number) {
    return this.prisma.jobApplication.findMany({
      where: { jobId },
      include: {
        user: { select: { id: true, name: true, email: true, title: true } },
      },
      orderBy: { appliedAt: 'desc' },
    });
  }

  updateApplicationStatus(applicationId: number, status: ApplicationStatus) {
    return this.prisma.jobApplication.update({
      where: { id: applicationId },
      data: { status },
    });
  }

  async getStats() {
    const [totalJobs, publishedJobs, totalApplications] = await Promise.all([
      this.prisma.job.count(),
      this.prisma.job.count({ where: { status: JobStatus.PUBLISHED } }),
      this.prisma.jobApplication.count(),
    ]);
    return { totalJobs, publishedJobs, totalApplications };
  }
}
