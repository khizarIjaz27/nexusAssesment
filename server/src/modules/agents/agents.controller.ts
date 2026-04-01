import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';
import { CreateAgentDto } from './dto/create-agent.dto';
import { UpdateAgentDto } from './dto/update-agent.dto';
import { AgentsService } from './agents.service';

@ApiTags('Agents')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('agents')
export class AgentsController {
  constructor(private readonly agentsService: AgentsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all agents for the signed-in user' })
  findAll(@Req() req: { user: { _id?: string; id?: string; email?: string; role?: string } }): Promise<any> {
    return this.agentsService.findAll(req.user);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new agent' })
  create(
    @Req() req: { user: { _id?: string; id?: string; email?: string; role?: string } },
    @Body() dto: CreateAgentDto,
  ): Promise<any> {
    return this.agentsService.create(dto, req.user);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update an agent' })
  update(
    @Param('id') id: string,
    @Req() req: { user: { _id?: string; id?: string; email?: string; role?: string } },
    @Body() dto: UpdateAgentDto,
  ): Promise<any> {
    return this.agentsService.update(id, dto, req.user);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete an agent' })
  remove(
    @Param('id') id: string,
    @Req() req: { user: { _id?: string; id?: string; email?: string; role?: string } },
  ): Promise<any> {
    return this.agentsService.delete(id, req.user);
  }
}
