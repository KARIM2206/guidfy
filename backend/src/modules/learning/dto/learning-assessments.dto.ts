import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ProjectStatus } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  Min,
  ValidateNested,
} from 'class-validator';

export class QuizOptionDto {
  @ApiProperty({ example: 'Dependency Injection' })
  @IsString()
  @IsNotEmpty()
  text!: string;

  @ApiProperty({ example: true })
  @IsBoolean()
  isCorrect!: boolean;
}

export class QuizQuestionDto {
  @ApiProperty({ example: 'What pattern does NestJS rely on for providers?' })
  @IsString()
  @IsNotEmpty()
  question!: string;

  @ApiProperty({ type: [QuizOptionDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => QuizOptionDto)
  options!: QuizOptionDto[];
}

export class CreateQuizDto {
  @ApiProperty({ example: 'NestJS Core Quiz' })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiProperty({ example: 1 })
  @IsInt()
  lessonId!: number;

  @ApiPropertyOptional({ example: 15, description: 'Time limit in minutes' })
  @IsOptional()
  @IsInt()
  @Min(1)
  timeLimit?: number;

  @ApiPropertyOptional({ example: 70, minimum: 0, maximum: 100 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(100)
  passingScore?: number;

  @ApiPropertyOptional({ type: [QuizQuestionDto] })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => QuizQuestionDto)
  questions?: QuizQuestionDto[];
}

export class QuizAnswerInputDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  questionId!: number;

  @ApiProperty({ example: 3 })
  @IsInt()
  optionId!: number;
}

export class SubmitQuizDto {
  @ApiProperty({ type: [QuizAnswerInputDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => QuizAnswerInputDto)
  answers!: QuizAnswerInputDto[];
}

export class CreateProjectDto {
  @ApiProperty({ example: 'E-Commerce REST API' })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiProperty({ example: 'Build a modular monolith API with NestJS & Prisma.' })
  @IsString()
  @IsNotEmpty()
  description!: string;

  @ApiProperty({ example: 1 })
  @IsInt()
  learningPathId!: number;

  @ApiPropertyOptional({ type: [String], example: ['NestJS', 'Prisma', 'MySQL'] })
  @IsOptional()
  @IsArray()
  technologies?: string[];

  @ApiPropertyOptional({ example: 'https://github.com/KARIM2206/guidfy' })
  @IsOptional()
  @IsString()
  githubUrl?: string;

  @ApiPropertyOptional({ enum: ProjectStatus, default: ProjectStatus.DRAFT })
  @IsOptional()
  @IsEnum(ProjectStatus)
  status?: ProjectStatus;
}

export class UpdateProjectDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  title?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  technologies?: string[];

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  githubUrl?: string;

  @ApiPropertyOptional({ enum: ProjectStatus })
  @IsOptional()
  @IsEnum(ProjectStatus)
  status?: ProjectStatus;
}

export class EnrollPathDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  learningPathId!: number;
}

export class CompleteLessonDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  lessonId!: number;
}
