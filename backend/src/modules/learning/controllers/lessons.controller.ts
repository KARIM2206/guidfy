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
import { CreateLessonDto, UpdateLessonDto } from '../dto/learning-core.dto';
import { LessonsService } from '../services/lessons.service';

@ApiTags('Learning')
@Controller('admin/lessons')
export class LessonsController {
  constructor(private readonly lessonsService: LessonsService) {}

  @Get('step/:stepId')
  @Public()
  @ApiOperation({ summary: 'List lessons belonging to a step' })
  findByStep(@Param('stepId', ParseIntPipe) stepId: number) {
    return this.lessonsService.findByStep(stepId);
  }

  @Get(':id')
  @Public()
  @ApiOperation({ summary: 'Get a single lesson by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.lessonsService.findOne(id);
  }

  @Post()
  @ApiBearerAuth('JWT-auth')
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @ApiOperation({ summary: 'Create a lesson (ADMIN / SUPER_ADMIN)' })
  create(@Body() dto: CreateLessonDto) {
    return this.lessonsService.create(dto);
  }

  @Put(':id')
  @ApiBearerAuth('JWT-auth')
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @ApiOperation({ summary: 'Update a lesson (ADMIN / SUPER_ADMIN)' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateLessonDto) {
    return this.lessonsService.update(id, dto);
  }

  @Delete(':id')
  @ApiBearerAuth('JWT-auth')
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @ApiOperation({ summary: 'Delete a lesson (ADMIN / SUPER_ADMIN)' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.lessonsService.remove(id);
  }
}
