import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { CommunityStatus } from '@prisma/client';
import {
  IsArray,
  IsEnum,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateCommunityDto {
  @ApiProperty({ example: 'NestJS Developers' })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({ example: 'nestjs-developers' })
  @IsString()
  @IsNotEmpty()
  slug!: string;

  @ApiPropertyOptional({ example: 'Discuss modular monoliths & NestJS.' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ example: 'code' })
  @IsOptional()
  @IsString()
  icon?: string;

  @ApiPropertyOptional({ example: '#E0234E' })
  @IsOptional()
  @IsString()
  color?: string;
}

export class UpdateCommunityStatusDto {
  @ApiProperty({ enum: CommunityStatus, example: CommunityStatus.SUSPENDED })
  @IsEnum(CommunityStatus)
  status!: CommunityStatus;
}

export class CreatePostDto {
  @ApiProperty({ example: 'Why Modular Monolith beats early Microservices' })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiProperty({ example: 'Detailed architectural breakdown...' })
  @IsString()
  @IsNotEmpty()
  body!: string;

  @ApiProperty({ example: 1 })
  @IsInt()
  communityId!: number;

  @ApiPropertyOptional({ type: [String], example: ['nestjs', 'architecture'] })
  @IsOptional()
  @IsArray()
  tags?: string[];

  @ApiPropertyOptional({ example: '5 min read' })
  @IsOptional()
  @IsString()
  readTime?: string;
}

export class CreateCommentDto {
  @ApiProperty({ example: 'Great post! Thanks for sharing.' })
  @IsString()
  @IsNotEmpty()
  body!: string;

  @ApiPropertyOptional({ example: 10, description: 'Parent comment ID for nested replies' })
  @IsOptional()
  @IsInt()
  parentId?: number;
}

export class CreateQuestionDto {
  @ApiProperty({ example: 'How to configure Swagger Bearer auth in NestJS?' })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiProperty({ example: 'I added DocumentBuilder().addBearerAuth()...' })
  @IsString()
  @IsNotEmpty()
  body!: string;

  @ApiProperty({ example: 1 })
  @IsInt()
  communityId!: number;

  @ApiPropertyOptional({ type: [String], example: ['nestjs', 'swagger'] })
  @IsOptional()
  @IsArray()
  tags?: string[];
}

export class CreateAnswerDto {
  @ApiProperty({ example: 'Decorate your controller with @ApiBearerAuth("JWT-auth").' })
  @IsString()
  @IsNotEmpty()
  body!: string;
}

export class VoteDto {
  @ApiProperty({ example: 12 })
  @IsInt()
  targetId!: number;

  @ApiProperty({ enum: ['question', 'answer', 'post'], example: 'post' })
  @IsIn(['question', 'answer', 'post'])
  targetType!: 'question' | 'answer' | 'post';

  @ApiProperty({ enum: [1, -1], example: 1 })
  @IsIn([1, -1])
  value!: 1 | -1;
}

export class CreateReportDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  communityId!: number;

  @ApiProperty({ enum: ['POST', 'QUESTION', 'COMMUNITY', 'USER'], example: 'POST' })
  @IsIn(['POST', 'QUESTION', 'COMMUNITY', 'USER'])
  targetType!: string;

  @ApiProperty({ example: 42 })
  @IsInt()
  targetId!: number;

  @ApiProperty({ example: 'SPAM' })
  @IsString()
  @IsNotEmpty()
  reason!: string;

  @ApiPropertyOptional({ example: 'Repeated promotional links.' })
  @IsOptional()
  @IsString()
  description?: string;
}

export class ResolveReportDto {
  @ApiProperty({ enum: ['RESOLVED', 'DISMISSED'], example: 'RESOLVED' })
  @IsIn(['RESOLVED', 'DISMISSED'])
  status!: 'RESOLVED' | 'DISMISSED';

  @ApiPropertyOptional({ example: 'Removed violating post.' })
  @IsOptional()
  @IsString()
  notes?: string;
}
