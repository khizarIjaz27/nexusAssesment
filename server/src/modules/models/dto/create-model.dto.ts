import { IsString, IsOptional, IsArray, IsObject } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateModelDto {
  @ApiProperty({ description: 'Model name' })
  @IsString()
  @IsOptional()
  name: string;

  @ApiProperty({ description: 'Lab/organization name' })
  @IsString()
  @IsOptional()
  lab: string;

  @ApiProperty({ description: 'Organization name' })
  @IsString()
  @IsOptional()
  org: string;

  @ApiProperty({ description: 'Model description' })
  @IsString()
  @IsOptional()
  desc: string;

  @ApiProperty({ description: 'Model tags' })
  @IsOptional()
  tags: string[];

  @ApiProperty({ description: 'Model icon (emoji)' })
  @IsOptional()
  icon: string;

  @ApiProperty({ description: 'Model icon background color' })
  @IsOptional()
  bg: string;

  @ApiProperty({ description: 'Badge type' })
  @IsOptional()
  badge: string;

  @ApiProperty({ description: 'Badge CSS class' })
  @IsOptional()
  badgeClass: string;

  @ApiProperty({ description: 'Price per 1M tokens' })
  @IsString()
  @IsOptional()
  price: string;

  @ApiProperty({ description: 'Model types' })
  @IsOptional()
  types: string[];

  @ApiProperty({ description: 'Model variations' })
  @IsArray()
  @IsOptional()
  variations: any[];

  @ApiProperty({ description: 'Model comparison data' })
  @IsOptional()
  comparison: any;

  @ApiProperty({ description: 'Prompt examples' })
  @IsOptional()
  promptExamples: any[];
}