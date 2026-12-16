import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsObject, IsOptional, IsString } from 'class-validator';

export class SendMessageDto {
  @ApiProperty({ example: 2, description: 'Recipient user ID' })
  @IsInt()
  receiverId!: number;

  @ApiProperty({ example: 'Hello! Are you ready for the code review?' })
  @IsString()
  @IsNotEmpty()
  content!: string;
}

export class CreateNotificationDto {
  @ApiProperty({ example: 2 })
  @IsInt()
  userId!: number;

  @ApiProperty({ example: 'Your job application was accepted!' })
  @IsString()
  @IsNotEmpty()
  message!: string;

  @ApiPropertyOptional({ example: 'SYSTEM', default: 'info' })
  @IsOptional()
  @IsString()
  type?: string;

  @ApiPropertyOptional({ example: { jobId: 12 } })
  @IsOptional()
  @IsObject()
  metadata?: Record<string, unknown>;
}
