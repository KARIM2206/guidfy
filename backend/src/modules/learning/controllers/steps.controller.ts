import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { Public } from '../../../common/decorators/public.decorator';
import { Roles } from '../../../common/decorators/roles.decorator';
import { CreateStepDto, UpdateStepDto } from '../dto/learning-core.dto';
import { StepsService } from '../services/steps.service';

@ApiTags('Learning')
@Controller('admin/steps')
export class StepsController {
  constructor(private readonly stepsService: StepsService) {}

  @Get('roadmap/:roadmapId')
  @Public()
  @ApiOperation({ summary: 'List steps belonging to a roadmap' })
  findByRoadmap(@Param('roadmapId', ParseIntPipe) roadmapId: number) {
    return this.stepsService.findByRoadmap(roadmapId);
  }

  @Get(':id')
  @Public()
  @ApiOperation({ summary: 'Get a single step with its lessons' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.stepsService.findOne(id);
  }

  @Post()
  @ApiBearerAuth('JWT-auth')
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @ApiOperation({ summary: 'Create a roadmap step (ADMIN / SUPER_ADMIN)' })
  create(@Body() dto: CreateStepDto) {
    return this.stepsService.create(dto);
  }

  @Put(':id')
  @ApiBearerAuth('JWT-auth')
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @ApiOperation({ summary: 'Update a roadmap step (ADMIN / SUPER_ADMIN)' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateStepDto) {
    return this.stepsService.update(id, dto);
  }

  @Delete(':id')
  @ApiBearerAuth('JWT-auth')
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @ApiOperation({ summary: 'Delete a roadmap step (ADMIN / SUPER_ADMIN)' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.stepsService.remove(id);
  }
}
