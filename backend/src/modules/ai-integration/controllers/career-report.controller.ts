import { Controller, Get } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import {
  AuthenticatedUser,
  CurrentUser,
} from '../../../common/decorators/current-user.decorator';
import { CareerReportService } from '../services/career-report.service';

@ApiTags('AI & Integrations')
@Controller('career-report')
export class CareerReportController {
  constructor(private readonly careerReportService: CareerReportService) {}

  @Get()
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Generate personalized career readiness report' })
  generate(@CurrentUser() user: AuthenticatedUser) {
    return this.careerReportService.generateReport(user.id);
  }
}
