import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ApplicationStatus, JobStatus, JobType } from '@prisma/client';
import {
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateJobDto {
  @ApiProperty({ example: 'Backend NestJS Engineer' })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiProperty({ example: 'Build scalable modular monolith services.' })
  @IsString()
  @IsNotEmpty()
  description!: string;

  @ApiProperty({ example: 'Guidfy Tech' })
  @IsString()
  @IsNotEmpty()
  company!: string;

  @ApiPropertyOptional({ example: 'Cairo, Egypt (Remote)' })
  @IsOptional()
  @IsString()
  location?: string;

  @ApiPropertyOptional({ example: '$1500 - $2500' })
  @IsOptional()
  @IsString()
  salary?: string;

  @ApiProperty({ enum: JobType, example: JobType.REMOTE })
  @IsEnum(JobType)
  jobType!: JobType;

  @ApiPropertyOptional({ enum: JobStatus, default: JobStatus.PUBLISHED })
  @IsOptional()
  @IsEnum(JobStatus)
  status?: JobStatus;

  @ApiProperty({ example: 1 })
  @IsInt()
  learningPathId!: number;

  @ApiPropertyOptional({ type: [String], example: ['NestJS', 'Prisma', 'MySQL'] })
  @IsOptional()
  @IsArray()
  skills?: string[];

  @ApiPropertyOptional({ example: 'Mid-Level' })
  @IsOptional()
  @IsString()
  experienceLevel?: string;

  @ApiPropertyOptional({ example: 'https://careers.guidfy.dev/apply/1' })
  @IsOptional()
  @IsString()
  applyLink?: string;

  @ApiPropertyOptional({ default: false })
  @IsOptional()
  @IsBoolean()
  isFeatured?: boolean;
}

export class UpdateJobDto {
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
  location?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  salary?: string;

  @ApiPropertyOptional({ enum: JobType })
  @IsOptional()
  @IsEnum(JobType)
  jobType?: JobType;

  @ApiPropertyOptional({ enum: JobStatus })
  @IsOptional()
  @IsEnum(JobStatus)
  status?: JobStatus;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  skills?: string[];

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  isFeatured?: boolean;
}

export class ApplyJobDto {
  @ApiPropertyOptional({ example: 'https://cdn.guidfy.dev/cv/student-1.pdf' })
  @IsOptional()
  @IsString()
  cvUrl?: string;

  @ApiPropertyOptional({ example: 'Excited to contribute to your backend team!' })
  @IsOptional()
  @IsString()
  coverLetter?: string;
}

export class UpdateApplicationStatusDto {
  @ApiProperty({ enum: ApplicationStatus, example: ApplicationStatus.ACCEPTED })
  @IsEnum(ApplicationStatus)
  status!: ApplicationStatus;
}
