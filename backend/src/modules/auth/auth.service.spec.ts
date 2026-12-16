import { jest } from '@jest/globals';
import { ConflictException, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Test, TestingModule } from '@nestjs/testing';
import { Role } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { PrismaService } from '../../common/database/prisma.service';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let prismaMock: {
    user: {
      findUnique: jest.Mock;
      create: jest.Mock;
      update: jest.Mock;
      delete: jest.Mock;
      findMany: jest.Mock;
      count: jest.Mock;
    };
  };

  beforeEach(async () => {
    prismaMock = {
      user: {
        findUnique: jest.fn(),
        create: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
        findMany: jest.fn(),
        count: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: PrismaService, useValue: prismaMock },
        {
          provide: ConfigService,
          useValue: { get: jest.fn().mockReturnValue('test-jwt-secret') },
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('registers a new student and returns a signed JWT token', async () => {
    prismaMock.user.findUnique.mockResolvedValue(null);
    prismaMock.user.create.mockResolvedValue({
      id: 1,
      email: 'new@guidfy.dev',
      name: 'New Student',
      role: Role.STUDENT,
      title: null,
      createdAt: new Date(),
    });

    const res = await service.register({
      email: 'new@guidfy.dev',
      name: 'New Student',
      password: 'password123',
    });

    expect(res.user.email).toBe('new@guidfy.dev');
    expect(typeof res.token).toBe('string');
    expect(res.token.split('.')).toHaveLength(3);
  });

  it('throws ConflictException when registering duplicate email', async () => {
    prismaMock.user.findUnique.mockResolvedValue({ id: 1, email: 'dup@guidfy.dev' });

    await expect(
      service.register({
        email: 'dup@guidfy.dev',
        name: 'Dup',
        password: 'password123',
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('logs in valid user and rejects wrong password', async () => {
    const hashedPassword = await bcrypt.hash('secret123', 6);
    prismaMock.user.findUnique.mockResolvedValue({
      id: 2,
      email: 'user@guidfy.dev',
      name: 'User',
      password: hashedPassword,
      role: Role.STUDENT,
      title: null,
      avatar: null,
    });

    const ok = await service.login({
      email: 'user@guidfy.dev',
      password: 'secret123',
    });
    expect(ok.user.id).toBe(2);
    expect(ok.token).toBeDefined();

    await expect(
      service.login({
        email: 'user@guidfy.dev',
        password: 'wrong-password',
      }),
    ).rejects.toThrow(UnauthorizedException);
  });
});
