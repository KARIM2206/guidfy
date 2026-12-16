import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import {
  AuthenticatedUser,
  CurrentUser,
} from '../../common/decorators/current-user.decorator';
import { Public } from '../../common/decorators/public.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { AssignBadgeDto, UpdateProfileDto } from './dto/users.dto';
import { UsersService } from './users.service';

function profileStorage(folder: 'avatars' | 'covers') {
  return diskStorage({
    destination: join(process.cwd(), 'uploads', folder),
    filename: (req, file, cb) => {
      const userId = (req as unknown as { user?: { id?: number } }).user?.id ?? 'u';
      cb(null, `${userId}-${Date.now()}${extname(file.originalname)}`);
    },
  });
}

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get authenticated user full profile' })
  getProfile(@CurrentUser() user: AuthenticatedUser) {
    return this.usersService.getUserProfile(user.id);
  }

  @Put('profile')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Update authenticated user profile fields' })
  updateProfile(
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: UpdateProfileDto,
  ) {
    return this.usersService.updateProfile(user.id, dto);
  }

  @Post('avatar')
  @ApiBearerAuth('JWT-auth')
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: { avatar: { type: 'string', format: 'binary' } },
    },
  })
  @ApiOperation({ summary: 'Upload user avatar image' })
  @UseInterceptors(FileInterceptor('avatar', { storage: profileStorage('avatars') }))
  uploadAvatar(
    @CurrentUser() user: AuthenticatedUser,
    @UploadedFile() file?: { filename: string },
  ) {
    if (!file) {
      throw new BadRequestException('Avatar file is required.');
    }
    return this.usersService.updateAvatar(user.id, `/uploads/avatars/${file.filename}`);
  }

  @Post('cover')
  @ApiBearerAuth('JWT-auth')
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: { cover: { type: 'string', format: 'binary' } },
    },
  })
  @ApiOperation({ summary: 'Upload user cover image' })
  @UseInterceptors(FileInterceptor('cover', { storage: profileStorage('covers') }))
  uploadCover(
    @CurrentUser() user: AuthenticatedUser,
    @UploadedFile() file?: { filename: string },
  ) {
    if (!file) {
      throw new BadRequestException('Cover file is required.');
    }
    return this.usersService.updateCover(user.id, `/uploads/covers/${file.filename}`);
  }

  @Get(':id/stats')
  @Public()
  @ApiOperation({ summary: 'Get public user statistics by ID' })
  getStats(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.getStats(id);
  }

  @Get(':id/badges')
  @Public()
  @ApiOperation({ summary: 'Get public user badges by ID' })
  getBadges(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.getBadges(id);
  }

  @Get(':id/tracks')
  @Public()
  @ApiOperation({ summary: 'Get public user track progress by ID' })
  getTracks(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.getTracks(id);
  }

  @Get(':id/info')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get basic user info by ID' })
  getUserById(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.getUserById(id);
  }

  @Post('admin/badges/assign')
  @ApiBearerAuth('JWT-auth')
  @Roles(Role.ADMIN, Role.SUPER_ADMIN)
  @ApiOperation({ summary: 'Assign a badge to a user (ADMIN / SUPER_ADMIN)' })
  assignBadge(@Body() dto: AssignBadgeDto) {
    return this.usersService.assignBadge(dto);
  }
}
