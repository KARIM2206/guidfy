import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { LessonType, LevelRoadmap, RoadmapStatus } from '@prisma/client';
import {
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CreateLearningPathDto {
  @ApiProperty({ example: 'Backend Engineering' })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiProperty({ example: 'Complete roadmap to master backend engineering.' })
  @IsString()
  @IsNotEmpty()
  description!: string;

  @ApiProperty({ example: 120, description: 'Estimated hours' })
  @IsInt()
  @Min(1)
  estimatedDuration!: number;

  @ApiPropertyOptional({ default: false })
  @IsOptional()
  @IsBoolean()
  isPublished?: boolean;

  @ApiPropertyOptional({ example: '/uploads/learning-path/backend.png' })
  @IsOptional()
  @IsString()
  image?: string;
}

export class UpdateLearningPathDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  title?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  @Min(1)
  estimatedDuration?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  isPublished?: boolean;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  image?: string;
}

export class CreateRoadmapDto {
  @ApiProperty({ example: 'NestJS Modular Monolith' })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiProperty({ example: 'nestjs-modular-monolith' })
  @IsString()
  @IsNotEmpty()
  slug!: string;

  @ApiPropertyOptional({ example: 'Master NestJS architecture.' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 'Backend' })
  @IsString()
  @IsNotEmpty()
  category!: string;

  @ApiPropertyOptional({ enum: LevelRoadmap, default: LevelRoadmap.BEGINNER })
  @IsOptional()
  @IsEnum(LevelRoadmap)
  level?: LevelRoadmap;

  @ApiProperty({ example: 40 })
  @IsInt()
  @Min(1)
  estimatedDuration!: number;

  @ApiPropertyOptional({ enum: RoadmapStatus, default: RoadmapStatus.DRAFT })
  @IsOptional()
  @IsEnum(RoadmapStatus)
  status?: RoadmapStatus;

  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @IsInt()
  learningPathId?: number;
}

export class UpdateRoadmapDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  title?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  category?: string;

  @ApiPropertyOptional({ enum: LevelRoadmap })
  @IsOptional()
  @IsEnum(LevelRoadmap)
  level?: LevelRoadmap;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  @Min(1)
  estimatedDuration?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  isPublished?: boolean;

  @ApiPropertyOptional({ enum: RoadmapStatus })
  @IsOptional()
  @IsEnum(RoadmapStatus)
  status?: RoadmapStatus;
}

export class CreateStepDto {
  @ApiProperty({ example: 'Dependency Injection & Modules' })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiPropertyOptional({ example: 'Understand providers and module boundaries.' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  order!: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  roadmapId!: number;

  @ApiPropertyOptional({ example: ['nestjs', 'typescript'] })
  @IsOptional()
  @IsArray()
  skills?: string[];
}

export class UpdateStepDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  title?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  @Min(1)
  order?: number;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  skills?: string[];
}

export class CreateLessonDto {
  @ApiProperty({ example: 'Introduction to NestJS Providers' })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ enum: LessonType, example: LessonType.VIDEO })
  @IsEnum(LessonType)
  type!: LessonType;

  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  order!: number;

  @ApiPropertyOptional({ example: 15 })
  @IsOptional()
  @IsInt()
  @Min(1)
  duration?: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  stepId!: number;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  skills?: string[];
}

export class UpdateLessonDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  title?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ enum: LessonType })
  @IsOptional()
  @IsEnum(LessonType)
  type?: LessonType;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  @Min(1)
  order?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  @Min(1)
  duration?: number;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  skills?: string[];
}
