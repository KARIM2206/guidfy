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
import { CreateRoadmapDto, UpdateRoadmapDto } from '../dto/learning-core.dto';
import { RoadmapsService } from '../services/roadmaps.service';

@ApiTags('Learning')
@Controller('admin/roadmaps')
export class RoadmapsController {
  constructor(private readonly roadmapsService: RoadmapsService) {}

  @Get()
  @Public()
  @ApiOperation({ summary: 'List all roadmaps' })
  findAll() {
    return this.roadmapsService.findAll();
  }

  @Get(':id')
  @Public()
  @ApiOperation({ summary: 'Get roadmap details with steps and lessons' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.roadmapsService.findOne(id);
  }

  @Post()
  @ApiBearerAuth('JWT-auth')
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @ApiOperation({ summary: 'Create a roadmap (ADMIN / SUPER_ADMIN)' })
  create(
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: CreateRoadmapDto,
  ) {
    return this.roadmapsService.create(user.id, dto);
  }

  @Put(':id')
  @ApiBearerAuth('JWT-auth')
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @ApiOperation({ summary: 'Update a roadmap (ADMIN / SUPER_ADMIN)' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateRoadmapDto,
  ) {
    return this.roadmapsService.update(id, dto);
  }

  @Delete(':id')
  @ApiBearerAuth('JWT-auth')
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @ApiOperation({ summary: 'Delete a roadmap (ADMIN / SUPER_ADMIN)' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.roadmapsService.remove(id);
  }
}
