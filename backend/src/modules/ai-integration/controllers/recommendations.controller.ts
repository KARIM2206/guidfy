import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import {
  AuthenticatedUser,
  CurrentUser,
} from '../../../common/decorators/current-user.decorator';
import { RecommendPathDto } from '../dto/ai-integration.dto';
import { RecommendationsService } from '../services/recommendations.service';

@ApiTags('AI & Integrations')
@Controller('recommendations')
export class RecommendationsController {
  constructor(
    private readonly recommendationsService: RecommendationsService,
  ) {}

  @Post('learning-path')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Generate AI learning path recommendation' })
  recommend(
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: RecommendPathDto,
  ) {
    return this.recommendationsService.recommendLearningPath(user.id, dto);
  }

  @Get('history')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get authenticated user recommendation history' })
  history(@CurrentUser() user: AuthenticatedUser) {
    return this.recommendationsService.getHistory(user.id);
  }
}
