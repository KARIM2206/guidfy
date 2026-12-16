import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/database/prisma.service';
import { AssignBadgeDto, UpdateProfileDto } from './dto/users.dto';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async getUserProfile(userId: number) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        title: true,
        avatar: true,
        cover: true,
        bio: true,
        experienceYears: true,
        stats: true,
        badges: { include: { badge: true } },
        tracks: true,
        createdAt: true,
      },
    });
    if (!user) {
      throw new NotFoundException('User profile not found.');
    }
    return user;
  }

  async updateProfile(userId: number, dto: UpdateProfileDto) {
    return this.prisma.user.update({
      where: { id: userId },
      data: dto,
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        title: true,
        bio: true,
        experienceYears: true,
        avatar: true,
        cover: true,
      },
    });
  }

  async updateAvatar(userId: number, avatarPath: string) {
    return this.prisma.user.update({
      where: { id: userId },
      data: { avatar: avatarPath },
      select: { id: true, avatar: true },
    });
  }

  async updateCover(userId: number, coverPath: string) {
    return this.prisma.user.update({
      where: { id: userId },
      data: { cover: coverPath },
      select: { id: true, cover: true },
    });
  }

  async getStats(userId: number) {
    const stats = await this.prisma.userStats.findUnique({
      where: { userId },
    });
    return stats ?? { userId, totalLessons: 0, totalQuizzes: 0, xp: 0 };
  }

  async getBadges(userId: number) {
    return this.prisma.userBadge.findMany({
      where: { userId },
      include: { badge: true },
    });
  }

  async getTracks(userId: number) {
    return this.prisma.trackProgress.findMany({
      where: { userId },
    });
  }

  async getUserById(userId: number) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        title: true,
        avatar: true,
        bio: true,
      },
    });
    if (!user) {
      throw new NotFoundException(`User #${userId} not found.`);
    }
    return user;
  }

  async assignBadge(dto: AssignBadgeDto) {
    return this.prisma.userBadge.create({
      data: {
        userId: dto.userId,
        badgeId: dto.badgeId,
      },
      include: { badge: true },
    });
  }
}
