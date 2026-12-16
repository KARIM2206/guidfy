import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ApiOperation, ApiSecurity, ApiTags } from '@nestjs/swagger';
import { Public } from '../../../common/decorators/public.decorator';
import { InternalTokenGuard } from '../../../common/guards/internal-token.guard';
import { N8nImportJobDto } from '../dto/ai-integration.dto';
import { N8nService } from '../services/n8n.service';

@ApiTags('AI & Integrations')
@Controller('n8n')
export class N8nController {
  constructor(private readonly n8nService: N8nService) {}

  @Post('jobs/import')
  @Public()
  @UseGuards(InternalTokenGuard)
  @ApiSecurity('internal-token')
  @ApiOperation({
    summary: 'Import or update scraped job from N8N (requires x-internal-token)',
  })
  importJob(@Body() dto: N8nImportJobDto) {
    return this.n8nService.importJob(dto);
  }
}
