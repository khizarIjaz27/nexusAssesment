import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsBoolean, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateAgentDto {
  @ApiProperty({ description: 'Agent name' })
  @IsString()
  @MinLength(2)
  name!: string;

  @ApiProperty({ description: 'Base model ID for the agent' })
  @IsString()
  modelId!: string;

  @ApiProperty({ description: 'System prompt that guides the agent' })
  @IsString()
  @MinLength(20)
  systemPrompt!: string;

  @ApiPropertyOptional({ description: 'Enabled tool names', type: [String] })
  @IsOptional()
  @IsArray()
  tools?: string[];

  @ApiPropertyOptional({ description: 'Whether the agent is active' })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
