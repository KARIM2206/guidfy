import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { JobStatus, JobType } from '@prisma/client';
import {
  IsArray,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';

export class RecommendPathDto {
  @ApiProperty({ example: 'Beginner', enum: ['Beginner', 'Intermediate', 'Advanced'] })
  @IsString()
  @IsNotEmpty()
  experience!: string;

  @ApiProperty({ type: [String], example: ['typescript', 'sql', 'nodejs'] })
  @IsArray()
  skills!: string[];

  @ApiProperty({ example: 'Backend' })
  @IsString()
  @IsNotEmpty()
  interest!: string;

  @ApiProperty({ example: 3, minimum: 1, maximum: 12 })
  @IsInt()
  @Min(1)
  @Max(12)
  hoursPerDay!: number;

  @ApiPropertyOptional({ example: 'Land a NestJS Backend Engineer role' })
  @IsOptional()
  @IsString()
  targetGoal?: string;
}

export class JobFeedbackDto {
  @ApiProperty({ example: 15 })
  @IsInt()
  jobId!: number;

  @ApiProperty({ example: 'APPLY', enum: ['VIEW', 'CLICK', 'SAVE', 'APPLY', 'DISMISS'] })
  @IsString()
  @IsNotEmpty()
  action!: string;

  @ApiPropertyOptional({ example: 0.87 })
  @IsOptional()
  @IsNumber()
  score?: number;

  @ApiPropertyOptional({ example: 0.8 })
  @IsOptional()
  @IsNumber()
  skillOverlap?: number;

  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @IsInt()
  label?: number;
}

export class N8nImportJobDto {
  @ApiProperty({ example: 'linkedin-987654' })
  @IsString()
  @IsNotEmpty()
  externalId!: string;

  @ApiProperty({ example: 'Node.js Backend Developer' })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiProperty({ example: 'Seeking an experienced Node.js / NestJS engineer.' })
  @IsString()
  @IsNotEmpty()
  description!: string;

  @ApiProperty({ example: 'Acme Corp' })
  @IsString()
  @IsNotEmpty()
  company!: string;

  @ApiPropertyOptional({ example: 'Remote' })
  @IsOptional()
  @IsString()
  location?: string;

  @ApiProperty({ enum: JobType, default: JobType.REMOTE })
  @IsEnum(JobType)
  jobType!: JobType;

  @ApiProperty({ example: 1 })
  @IsInt()
  learningPathId!: number;

  @ApiProperty({ example: 1, description: 'Admin user ID owning imported jobs' })
  @IsInt()
  createdById!: number;

  @ApiPropertyOptional({ example: 'linkedin' })
  @IsOptional()
  @IsString()
  source?: string;

  @ApiPropertyOptional({ type: [String], example: ['Node.js', 'NestJS'] })
  @IsOptional()
  @IsArray()
  skills?: string[];

  @ApiPropertyOptional({ example: 'https://linkedin.com/jobs/view/987654' })
  @IsOptional()
  @IsString()
  applyLink?: string;

  @ApiPropertyOptional({ enum: JobStatus, default: JobStatus.PUBLISHED })
  @IsOptional()
  @IsEnum(JobStatus)
  status?: JobStatus;
}

export class TriggerRetrainDto {
  @ApiPropertyOptional({ example: 'Weekly scheduled retrain' })
  @IsOptional()
  @IsString()
  reason?: string;
}
