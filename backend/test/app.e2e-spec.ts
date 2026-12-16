import { jest } from '@jest/globals';
import { NestExpressApplication } from '@nestjs/platform-express';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/common/database/prisma.service';
import { configureApp } from '../src/app.setup';

describe('Core App, Health & Swagger (e2e)', () => {
  let app: NestExpressApplication;

  beforeAll(async () => {
    const prismaMock = {
      isHealthy: jest.fn().mockResolvedValue(true),
      $connect: jest.fn(),
      $disconnect: jest.fn(),
    };

    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(PrismaService)
      .useValue(prismaMock)
      .compile();

    app = moduleFixture.createNestApplication<NestExpressApplication>();
    await configureApp(app);
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /api/health returns wrapped healthy response', async () => {
    const res = await request(app.getHttpServer())
      .get('/api/health')
      .expect(200);

    expect(res.body.success).toBe(true);
    expect(res.body.data).toMatchObject({
      status: 'ok',
      service: 'guidfy-backend-nest',
      database: 'connected',
    });
  });

  it('GET /api/docs-json serves valid OpenAPI 3.0 Swagger schema', async () => {
    const res = await request(app.getHttpServer())
      .get('/api/docs-json')
      .expect(200);

    expect(res.body.openapi).toMatch(/^3\./);
    expect(res.body.info.title).toBe('Guidfy API — Modular Monolith');
    expect(res.body.paths['/api/health']).toBeDefined();
    expect(res.body.paths['/api/auth/login']).toBeDefined();
    expect(res.body.paths['/api/auth/register']).toBeDefined();
    expect(res.body.paths['/api/users/profile']).toBeDefined();
    expect(res.body.paths['/api/super-admin/learning-paths']).toBeDefined();
    expect(res.body.paths['/api/admin/roadmaps']).toBeDefined();
    expect(res.body.paths['/api/admin/steps']).toBeDefined();
    expect(res.body.paths['/api/admin/lessons']).toBeDefined();
    expect(res.body.paths['/api/quiz']).toBeDefined();
    expect(res.body.paths['/api/admin/projects']).toBeDefined();
    expect(res.body.paths['/api/student/dashboard']).toBeDefined();
    expect(res.body.paths['/api/admin/jobs']).toBeDefined();
    expect(res.body.paths['/api/communities']).toBeDefined();
    expect(res.body.paths['/api/posts']).toBeDefined();
    expect(res.body.paths['/api/reports']).toBeDefined();
    expect(res.body.paths['/api/chat']).toBeDefined();
    expect(res.body.paths['/api/notifications']).toBeDefined();
    expect(res.body.paths['/api/recommendations/learning-path']).toBeDefined();
    expect(res.body.paths['/api/feedback/job']).toBeDefined();
    expect(res.body.paths['/api/career-report']).toBeDefined();
    expect(res.body.paths['/api/super-admin/ai-training/status']).toBeDefined();
    expect(res.body.paths['/api/n8n/jobs/import']).toBeDefined();
    expect(res.body.components.securitySchemes['JWT-auth']).toBeDefined();
    expect(res.body.components.securitySchemes['internal-token']).toBeDefined();
  });

  it('POST /api/n8n/jobs/import rejects missing internal token with 401', async () => {
    const res = await request(app.getHttpServer())
      .post('/api/n8n/jobs/import')
      .send({})
      .expect(401);

    expect(res.body.success).toBe(false);
    expect(res.body.statusCode).toBe(401);
  });

  it('GET /api/auth/me rejects unauthenticated requests with 401', async () => {
    const res = await request(app.getHttpServer())
      .get('/api/auth/me')
      .expect(401);

    expect(res.body.success).toBe(false);
    expect(res.body.statusCode).toBe(401);
  });

  it('returns standardized error envelope on unknown routes', async () => {
    const res = await request(app.getHttpServer())
      .get('/api/does-not-exist')
      .expect(404);

    expect(res.body).toMatchObject({
      success: false,
      statusCode: 404,
      path: '/api/does-not-exist',
    });
  });
});
