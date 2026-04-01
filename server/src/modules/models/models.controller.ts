import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';
import { CreateModelDto } from './dto/create-model.dto';
import { ModelFilterDto } from './dto/model-filter.dto';
import { UpdateModelDto } from './dto/update-model.dto';
import { ModelsService } from './models.service';

@ApiTags('Models')
@Controller('models')
@UseGuards(JwtAuthGuard)
export class ModelsController {
  constructor(private readonly modelsService: ModelsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all models with optional filters' })
  findAll(@Query() filter: ModelFilterDto, @Query() pagination: PaginationDto) {
    return this.modelsService.findAll(filter, pagination);
  }

  @Get('search')
  @ApiOperation({ summary: 'Search models by query' })
  search(@Query('q') query: string) {
    return this.modelsService.search({ search: query });
  }

  @Get('labs')
  @ApiOperation({ summary: 'Get all labs with model counts' })
  getLabs() {
    return this.modelsService.getLabs();
  }

  @Get('types')
  @ApiOperation({ summary: 'Get all model types' })
  getTypes() {
    return this.modelsService.getTypes();
  }

  @Get('compare')
  @ApiOperation({ summary: 'Compare multiple models' })
  compare(@Query('ids') ids: string) {
    return this.modelsService.compare(
      ids.split(',').map((id) => id.trim()).filter(Boolean),
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get model by ID' })
  findOne(@Param('id') id: string) {
    return this.modelsService.findById(id);
  }

  @Post()
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create new model (admin only)' })
  create(@Body() dto: CreateModelDto) {
    return this.modelsService.create(dto);
  }

  @Patch(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update model (admin only)' })
  update(@Param('id') id: string, @Body() dto: UpdateModelDto) {
    return this.modelsService.update(id, dto);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete model (admin only)' })
  remove(@Param('id') id: string) {
    return this.modelsService.delete(id);
  }
}
