import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import {
  IsEmail,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';

export class RegisterDto {
  @ApiProperty({ example: 'student@guidfy.dev' })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: 'Karim Ahmed' })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({ example: 'StrongP@ss123', minLength: 6 })
  @IsString()
  @MinLength(6)
  password!: string;

  @ApiPropertyOptional({ example: 'Full-Stack Developer' })
  @IsOptional()
  @IsString()
  title?: string;
}

export class LoginDto {
  @ApiProperty({ example: 'student@guidfy.dev' })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: 'StrongP@ss123' })
  @IsString()
  @IsNotEmpty()
  password!: string;
}

export class ChangeRoleDto {
  @ApiProperty({ example: 5 })
  @IsInt()
  userId!: number;

  @ApiProperty({ enum: Role, example: Role.ADMIN })
  @IsEnum(Role)
  role!: Role;
}

export class AddUserDto extends RegisterDto {
  @ApiPropertyOptional({ enum: Role, default: Role.STUDENT })
  @IsOptional()
  @IsEnum(Role)
  role?: Role;
}

export class DeleteUserDto {
  @ApiProperty({ example: 5 })
  @IsInt()
  userId!: number;
}
