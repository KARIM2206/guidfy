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
import {
  AuthenticatedUser,
  CurrentUser,
} from '../../../common/decorators/current-user.decorator';
import { Public } from '../../../common/decorators/public.decorator';
import { Roles } from '../../../common/decorators/roles.decorator';
import {
  CreateLearningPathDto,
  UpdateLearningPathDto,
} from '../dto/learning-core.dto';
import { LearningPathsService } from '../services/learning-paths.service';

@ApiTags('Learning')
@Controller('super-admin/learning-paths')
export class LearningPathsController {
  constructor(private readonly learningPathsService: LearningPathsService) {}

  @Get()
  @Public()
  @ApiOperation({ summary: 'List all learning paths with roadmaps and counts' })
  findAll() {
    return this.learningPathsService.findAll();
  }

  @Get(':id')
  @Public()
  @ApiOperation({ summary: 'Get a single learning path by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.learningPathsService.findOne(id);
  }

  @Post()
  @ApiBearerAuth('JWT-auth')
  @Roles(Role.SUPER_ADMIN)
  @ApiOperation({ summary: 'Create a new learning path (SUPER_ADMIN)' })
  create(
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: CreateLearningPathDto,
  ) {
    return this.learningPathsService.create(user.id, dto);
  }

  @Put(':id')
  @ApiBearerAuth('JWT-auth')
  @Roles(Role.SUPER_ADMIN)
  @ApiOperation({ summary: 'Update a learning path (SUPER_ADMIN)' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateLearningPathDto,
  ) {
    return this.learningPathsService.update(id, dto);
  }

  @Delete(':id')
  @ApiBearerAuth('JWT-auth')
  @Roles(Role.SUPER_ADMIN)
  @ApiOperation({ summary: 'Delete a learning path (SUPER_ADMIN)' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.learningPathsService.remove(id);
  }
}
