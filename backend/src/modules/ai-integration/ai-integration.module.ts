import { Module } from '@nestjs/common';
import { AiTrainingController } from './controllers/ai-training.controller';
import { CareerReportController } from './controllers/career-report.controller';
import { FeedbackController } from './controllers/feedback.controller';
import { N8nController } from './controllers/n8n.controller';
import { RecommendationsController } from './controllers/recommendations.controller';
import { CareerReportService } from './services/career-report.service';
import { FeedbackService } from './services/feedback.service';
import { N8nService } from './services/n8n.service';
import { RecommendationsService } from './services/recommendations.service';

@Module({
  controllers: [
    RecommendationsController,
    FeedbackController,
    CareerReportController,
    AiTrainingController,
    N8nController,
  ],
  providers: [
    RecommendationsService,
    FeedbackService,
    CareerReportService,
    N8nService,
  ],
  exports: [
    RecommendationsService,
    FeedbackService,
    CareerReportService,
    N8nService,
  ],
})
export class AiIntegrationModule {}
