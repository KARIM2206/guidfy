import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Role } from '@prisma/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { PrismaService } from '../../common/database/prisma.service';
import {
  AddUserDto,
  ChangeRoleDto,
  DeleteUserDto,
  LoginDto,
  RegisterDto,
} from './dto/auth.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
  ) {}

  signToken(user: { id: number; email: string; role: Role }): string {
    const secret = this.configService.get<string>('jwtSecret') || 'dev-secret';
    return jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      secret,
      { expiresIn: '7d' },
    );
  }

  async register(dto: RegisterDto) {
    const existing = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (existing) {
      throw new ConflictException('Email is already registered.');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);
    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        name: dto.name,
        password: hashedPassword,
        title: dto.title,
        role: Role.STUDENT,
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        title: true,
        createdAt: true,
      },
    });

    const token = this.signToken(user);
    return { user, token };
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (!user) {
      throw new UnauthorizedException('Invalid email or password.');
    }

    const isValid = await bcrypt.compare(dto.password, user.password);
    if (!isValid) {
      throw new UnauthorizedException('Invalid email or password.');
    }

    const token = this.signToken(user);
    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        title: user.title,
        avatar: user.avatar,
      },
    };
  }

  async getCurrentUser(userId: number) {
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
        createdAt: true,
      },
    });
    if (!user) {
      throw new NotFoundException('User not found.');
    }
    return user;
  }

  async getAllUsers() {
    return this.prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        title: true,
        avatar: true,
        createdAt: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async changeUserRole(dto: ChangeRoleDto) {
    return this.prisma.user.update({
      where: { id: dto.userId },
      data: { role: dto.role },
      select: { id: true, email: true, name: true, role: true },
    });
  }

  async addUser(dto: AddUserDto) {
    const existing = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (existing) {
      throw new ConflictException('Email is already registered.');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);
    return this.prisma.user.create({
      data: {
        email: dto.email,
        name: dto.name,
        password: hashedPassword,
        title: dto.title,
        role: dto.role ?? Role.STUDENT,
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        title: true,
        createdAt: true,
      },
    });
  }

  async deleteUser(dto: DeleteUserDto) {
    await this.prisma.user.delete({ where: { id: dto.userId } });
    return { deleted: true, userId: dto.userId };
  }

  async getDashboardStats() {
    const [totalUsers, totalLearningPaths, totalRoadmaps, totalJobs, totalCommunities] =
      await Promise.all([
        this.prisma.user.count(),
        this.prisma.learningPath.count(),
        this.prisma.roadmap.count(),
        this.prisma.job.count(),
        this.prisma.community.count(),
      ]);

    return {
      totalUsers,
      totalLearningPaths,
      totalRoadmaps,
      totalJobs,
      totalCommunities,
    };
  }
}
