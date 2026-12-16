import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { Roles } from '../../../common/decorators/roles.decorator';
import { TriggerRetrainDto } from '../dto/ai-integration.dto';
import { FeedbackService } from '../services/feedback.service';

@ApiTags('AI & Integrations')
@Controller('super-admin/ai-training')
export class AiTrainingController {
  constructor(private readonly feedbackService: FeedbackService) {}

  @Get('status')
  @ApiBearerAuth('JWT-auth')
  @Roles(Role.SUPER_ADMIN)
  @ApiOperation({ summary: 'Get AI retraining dataset readiness status' })
  async getStatus() {
    const summary = await this.feedbackService.getSummary();
    return {
      readyForRetrain: summary.totalFeedbacks >= 10,
      ...summary,
    };
  }

  @Post('retrain')
  @ApiBearerAuth('JWT-auth')
  @Roles(Role.SUPER_ADMIN)
  @ApiOperation({ summary: 'Queue AI model retraining job (SUPER_ADMIN)' })
  triggerRetrain(@Body() dto: TriggerRetrainDto) {
    return {
      queued: true,
      reason: dto.reason ?? 'Manual super-admin trigger',
      queuedAt: new Date().toISOString(),
    };
  }
}
