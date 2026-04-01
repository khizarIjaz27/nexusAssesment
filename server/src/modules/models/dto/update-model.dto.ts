import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsBoolean, IsNumber, IsOptional, IsString } from 'class-validator';
import { ModelComparison, ModelVariation, PromptExample } from '../schemas/model.schema';

export class UpdateModelDto {
  @IsOptional()
  @ApiProperty({ description: 'Model name', required: false })
  @IsString()
  name?: string;

  @IsOptional()
  @ApiProperty({ description: 'Lab/organization name', required: false })
  @IsString()
  lab?: string;

  @IsOptional()
  @ApiProperty({ description: 'Organization name', required: false })
  @IsString()
  org?: string;

  @IsOptional()
  @ApiProperty({ description: 'Model description', required: false })
  @IsString()
  desc?: string;

  @IsOptional()
  @ApiProperty({ description: 'Model tags', required: false })
  tags?: string[];

  @IsOptional()
  @ApiProperty({ description: 'Model icon', required: false })
  icon?: string;

  @IsOptional()
  @ApiProperty({ description: 'Model icon background color', required: false })
  bg?: string;

  @IsOptional()
  @ApiProperty({ description: 'Badge type', required: false })
  badge?: string;

  @IsOptional()
  @ApiProperty({ description: 'Badge CSS class', required: false })
  badgeClass?: string;

  @IsOptional()
  @ApiProperty({ description: 'Price per 1M tokens', required: false })
  @IsString()
  price?: string;

  @IsOptional()
  @ApiProperty({ description: 'Model types', required: false })
  types?: string[];

  @IsOptional()
  @ApiProperty({ description: 'Model variations', required: false })
  @IsArray()
  variations?: ModelVariation[];

  @IsOptional()
  @ApiProperty({ description: 'Model comparison data', required: false })
  comparison?: ModelComparison;

  @IsOptional()
  @ApiProperty({ description: 'Prompt examples', required: false })
  promptExamples?: PromptExample[];

  @IsOptional()
  @ApiProperty({ description: 'User rating', required: false })
  @IsNumber()
  rating?: number;

  @IsOptional()
  @ApiProperty({ description: 'Number of reviews', required: false })
  @IsNumber()
  reviews?: number;

  @IsOptional()
  @ApiProperty({ description: 'Price start number for filtering', required: false })
  @IsNumber()
  priceStart?: number;

  @IsOptional()
  @ApiProperty({ description: 'Featured model flag', required: false })
  @IsBoolean()
  isFeatured?: boolean;

  @IsOptional()
  @ApiProperty({ description: 'Trending model flag', required: false })
  @IsBoolean()
  isTrending?: boolean;

  @IsOptional()
  @ApiProperty({ description: 'Trending order', required: false })
  @IsNumber()
  trendingOrder?: number;
}
