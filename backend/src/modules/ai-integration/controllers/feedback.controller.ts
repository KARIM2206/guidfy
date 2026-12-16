import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import {
  AuthenticatedUser,
  CurrentUser,
} from '../../../common/decorators/current-user.decorator';
import { Roles } from '../../../common/decorators/roles.decorator';
import { JobFeedbackDto } from '../dto/ai-integration.dto';
import { FeedbackService } from '../services/feedback.service';

@ApiTags('AI & Integrations')
@Controller('feedback')
export class FeedbackController {
  constructor(private readonly feedbackService: FeedbackService) {}

  @Post('job')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Record student feedback on a job recommendation' })
  recordJobFeedback(
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: JobFeedbackDto,
  ) {
    return this.feedbackService.recordJobFeedback(user.id, dto);
  }

  @Get('summary')
  @ApiBearerAuth('JWT-auth')
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @ApiOperation({ summary: 'Get aggregated recommendation feedback metrics' })
  getSummary() {
    return this.feedbackService.getSummary();
  }
}
