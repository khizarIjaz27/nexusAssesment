import { IsEmail, IsString, MinLength, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {
  @ApiProperty({ description: 'User email address' })
  @IsEmail()
  @IsString()
  email: string;

  @ApiProperty({ description: 'User display name' })
  @IsString()
  @MinLength(3)
  name: string;

  @ApiProperty({ description: 'Password' })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({ description: 'Profile avatar URL' })
  @IsOptional()
  @IsString()
  avatar: string;

  @ApiProperty({ description: 'Preferred language' })
  @IsOptional()
  preferredLang: string;
}