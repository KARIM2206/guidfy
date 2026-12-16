import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, OpenAPIObject, SwaggerModule } from '@nestjs/swagger';

export function setupSwagger(app: INestApplication): OpenAPIObject {
  const config = new DocumentBuilder()
    .setTitle('Guidfy API — Modular Monolith')
    .setDescription(
      'REST API documentation for the Guidfy backend built with NestJS Modular Monolith architecture, Prisma ORM, and MySQL.',
    )
    .setVersion('2.0.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Enter JWT access token',
      },
      'JWT-auth',
    )
    .addCookieAuth('token', {
      type: 'apiKey',
      in: 'cookie',
      name: 'token',
      description: 'HTTP-only JWT cookie authentication',
    })
    .addApiKey(
      {
        type: 'apiKey',
        in: 'header',
        name: 'x-internal-token',
        description: 'Internal service-to-service token (AI / N8N)',
      },
      'internal-token',
    )
    .addTag('Health', 'Service liveness & database readiness endpoints')
    .addTag('Auth', 'Authentication, JWT, password reset & session management')
    .addTag('Users', 'User profiles, skills & administration')
    .addTag('Learning', 'Learning paths, roadmaps, steps, lessons, quizzes & projects')
    .addTag('Jobs', 'Job listings & student applications')
    .addTag('Community', 'Communities, posts, Q&A, votes, reports & moderation')
    .addTag('Communication', 'Chat messages & notifications')
    .addTag('AI & Integrations', 'Recommendations, feedback, career reports, retraining & N8N')
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
      docExpansion: 'none',
      filter: true,
      showRequestDuration: true,
    },
    customSiteTitle: 'Guidfy API Docs',
  });

  return document;
}
