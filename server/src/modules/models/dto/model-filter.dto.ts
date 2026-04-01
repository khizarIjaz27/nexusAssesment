import { IsString, IsOptional, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ModelFilterDto {
  @ApiProperty({ description: 'Search query (case-insensitive)' })
  @IsString()
  @IsOptional()
  search: string;

  @ApiProperty({ description: 'Lab filter' })
  @IsString()
  @IsOptional()
  lab: string;

  @ApiProperty({ description: 'Type filter (comma-separated)' })
  @IsString()
  @IsOptional()
  types: string;

  @ApiProperty({ description: 'Maximum price filter' })
  @IsNumber()
  @IsOptional()
  priceMax: number;

  @ApiProperty({ description: 'Minimum rating filter' })
  @IsNumber()
  @IsOptional()
  minRating: number;

  @ApiProperty({ description: 'Sort order' })
  @IsString()
  @IsOptional()
  sort: string;
}