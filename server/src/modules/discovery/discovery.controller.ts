import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { DiscoverDto } from './dto/discover.dto';
import { DiscoveryService } from './discovery.service';

@ApiTags('Discovery')
@Controller('discover')
export class DiscoveryController {
  constructor(private readonly discoveryService: DiscoveryService) {}

  @Get('actions')
  @ApiOperation({ summary: 'Get landing page quick actions' })
  getActions() {
    return this.discoveryService.getActions();
  }

  @Post('resolve')
  @ApiOperation({ summary: 'Resolve a search or action into models and a prompt' })
  resolve(@Body() dto: DiscoverDto) {
    return this.discoveryService.resolve(dto);
  }
}
