import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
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
  CreateCommunityDto,
  UpdateCommunityStatusDto,
} from '../dto/community.dto';
import { CommunitiesService } from '../services/communities.service';

@ApiTags('Community')
@Controller('communities')
export class CommunitiesController {
  constructor(private readonly communitiesService: CommunitiesService) {}

  @Get()
  @Public()
  @ApiOperation({ summary: 'List all communities' })
  findAll() {
    return this.communitiesService.findAll();
  }

  @Get(':id')
  @Public()
  @ApiOperation({ summary: 'Get community details by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.communitiesService.findOne(id);
  }

  @Post()
  @ApiBearerAuth('JWT-auth')
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @ApiOperation({ summary: 'Create a community (ADMIN / SUPER_ADMIN)' })
  create(
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: CreateCommunityDto,
  ) {
    return this.communitiesService.create(user.id, dto);
  }

  @Post(':id/join')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Join a community' })
  join(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.communitiesService.join(id, user.id);
  }

  @Post(':id/leave')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Leave a community' })
  leave(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.communitiesService.leave(id, user.id);
  }

  @Patch(':id/status')
  @ApiBearerAuth('JWT-auth')
  @Roles(Role.SUPER_ADMIN)
  @ApiOperation({ summary: 'Moderate community status (SUPER_ADMIN)' })
  updateStatus(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCommunityStatusDto,
  ) {
    return this.communitiesService.updateStatus(id, user.id, dto.status);
  }
}
