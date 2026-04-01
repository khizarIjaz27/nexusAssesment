import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsOptional, IsString } from 'class-validator';

export class DiscoverDto {
  @ApiPropertyOptional({ description: 'User search query' })
  @IsOptional()
  @IsString()
  query?: string;

  @ApiPropertyOptional({ description: 'Action or intent label' })
  @IsOptional()
  @IsString()
  action?: string;

  @ApiPropertyOptional({ description: 'Input source', example: 'search' })
  @IsOptional()
  @IsString()
  source?: string;

  @ApiPropertyOptional({ description: 'Attachment hints' })
  @IsOptional()
  @IsArray()
  attachments?: Array<{
    type: string;
    name?: string;
  }>;
}
