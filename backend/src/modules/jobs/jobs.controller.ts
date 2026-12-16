import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { JobStatus, Role } from '@prisma/client';
import {
  AuthenticatedUser,
  CurrentUser,
} from '../../common/decorators/current-user.decorator';
import { Public } from '../../common/decorators/public.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import {
  ApplyJobDto,
  CreateJobDto,
  UpdateApplicationStatusDto,
  UpdateJobDto,
} from './dto/jobs.dto';
import { JobsService } from './jobs.service';

@ApiTags('Jobs')
@Controller('admin/jobs')
export class JobsController {
  constructor(private readonly jobsService: JobsService) {}

  @Get()
  @Public()
  @ApiQuery({ name: 'learningPathId', required: false, type: Number })
  @ApiQuery({ name: 'status', required: false, enum: JobStatus })
  @ApiOperation({ summary: 'List jobs with optional filters' })
  findAll(
    @Query('learningPathId') learningPathId?: string,
    @Query('status') status?: JobStatus,
  ) {
    return this.jobsService.findAll({
      learningPathId: learningPathId ? Number(learningPathId) : undefined,
      status,
    });
  }

  @Get('stats')
  @ApiBearerAuth('JWT-auth')
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @ApiOperation({ summary: 'Get job and application statistics' })
  getStats() {
    return this.jobsService.getStats();
  }

  @Get(':id')
  @Public()
  @ApiOperation({ summary: 'Get a job by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.jobsService.findOne(id);
  }

  @Post()
  @ApiBearerAuth('JWT-auth')
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @ApiOperation({ summary: 'Create a job listing (ADMIN / SUPER_ADMIN)' })
  create(@CurrentUser() user: AuthenticatedUser, @Body() dto: CreateJobDto) {
    return this.jobsService.create(user.id, dto);
  }

  @Put(':id')
  @ApiBearerAuth('JWT-auth')
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @ApiOperation({ summary: 'Update a job listing (ADMIN / SUPER_ADMIN)' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateJobDto) {
    return this.jobsService.update(id, dto);
  }

  @Delete(':id')
  @ApiBearerAuth('JWT-auth')
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @ApiOperation({ summary: 'Delete a job listing (ADMIN / SUPER_ADMIN)' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.jobsService.remove(id);
  }

  @Post(':id/apply')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Apply to a job as authenticated student' })
  apply(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ApplyJobDto,
  ) {
    return this.jobsService.apply(user.id, id, dto);
  }

  @Get(':id/applications')
  @ApiBearerAuth('JWT-auth')
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @ApiOperation({ summary: 'List all applications for a job' })
  getApplications(@Param('id', ParseIntPipe) id: number) {
    return this.jobsService.getApplications(id);
  }

  @Patch('applications/:applicationId/status')
  @ApiBearerAuth('JWT-auth')
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @ApiOperation({ summary: 'Update a job application status' })
  updateApplicationStatus(
    @Param('applicationId', ParseIntPipe) applicationId: number,
    @Body() dto: UpdateApplicationStatusDto,
  ) {
    return this.jobsService.updateApplicationStatus(applicationId, dto.status);
  }
}
