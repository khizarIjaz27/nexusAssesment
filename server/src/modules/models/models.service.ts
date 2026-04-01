import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { FilterQuery, Model, SortOrder } from 'mongoose';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { CreateModelDto } from './dto/create-model.dto';
import { ModelFilterDto } from './dto/model-filter.dto';
import { UpdateModelDto } from './dto/update-model.dto';
import { ModelDocument, ModelEntity } from './schemas/model.schema';

@Injectable()
export class ModelsService {
  constructor(
    @InjectModel(ModelEntity.name)
    private readonly modelModel: Model<ModelDocument>,
  ) {}

  async findAll(filter: ModelFilterDto, pagination: PaginationDto) {
    const query: FilterQuery<ModelEntity> = {};

    if (filter.search) {
      query.$or = [
        { name: { $regex: filter.search, $options: 'i' } },
        { desc: { $regex: filter.search, $options: 'i' } },
        { org: { $regex: filter.search, $options: 'i' } },
        { tags: { $regex: filter.search, $options: 'i' } },
      ];
    }

    if (filter.lab) {
      query.lab = filter.lab;
    }

    if (filter.types) {
      const types = filter.types.split(',').map((type) => type.trim()).filter(Boolean);
      if (types.length > 0) {
        query.types = { $in: types };
      }
    }

    if (filter.priceMax !== undefined) {
      query.priceStart = { $lte: filter.priceMax };
    }

    if (filter.minRating !== undefined) {
      query.rating = { $gte: filter.minRating };
    }

    const page = Number(pagination.page) || 1;
    const limit = Number(pagination.limit) || 20;
    const skip = (page - 1) * limit;
    const sort: Record<string, SortOrder> =
      filter.sort === 'rating-desc'
        ? { rating: -1 }
        : filter.sort === 'price-asc'
          ? { priceStart: 1 }
          : filter.sort === 'price-desc'
            ? { priceStart: -1 }
            : { name: 1 };

    const [data, total] = await Promise.all([
      this.modelModel.find(query).sort(sort).skip(skip).limit(limit).lean(),
      this.modelModel.countDocuments(query),
    ]);

    return {
      success: true,
      data,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1,
      },
    };
  }

  async findById(id: string) {
    const model = await this.modelModel.findOne({ id }).lean();
    if (!model) {
      throw new NotFoundException(`Model with ID ${id} not found`);
    }

    return {
      success: true,
      data: model,
    };
  }

  async search(query: { search: string }) {
    const models = await this.modelModel
      .find({
        $or: [
          { name: { $regex: query.search, $options: 'i' } },
          { desc: { $regex: query.search, $options: 'i' } },
          { org: { $regex: query.search, $options: 'i' } },
          { tags: { $regex: query.search, $options: 'i' } },
        ],
      })
      .limit(100)
      .lean();

    return {
      success: true,
      data: models,
      meta: {
        total: models.length,
      },
    };
  }

  async getLabs() {
    const labs = await this.modelModel.aggregate<{ _id: string; count: number }>([
      {
        $group: {
          _id: '$lab',
          count: { $sum: 1 },
        },
      },
    ]);

    return {
      success: true,
      data: labs.map((lab) => ({
        id: lab._id,
        name: lab._id,
        modelCount: lab.count,
      })),
    };
  }

  async getTypes() {
    const types = await this.modelModel.distinct('types');
    return {
      success: true,
      data: types,
    };
  }

  async compare(ids: string[]) {
    const models = await this.modelModel.find({ id: { $in: ids } }).lean();
    return {
      success: true,
      data: models,
    };
  }

  async create(dto: CreateModelDto) {
    const newModel = await this.modelModel.create(dto);
    return {
      success: true,
      data: newModel,
    };
  }

  async update(id: string, dto: UpdateModelDto) {
    const updated = await this.modelModel
      .findOneAndUpdate({ id }, dto, { new: true })
      .lean();

    if (!updated) {
      throw new NotFoundException(`Model with ID ${id} not found`);
    }

    return {
      success: true,
      data: updated,
    };
  }

  async delete(id: string) {
    const result = await this.modelModel.findOneAndDelete({ id }).lean();
    if (!result) {
      throw new NotFoundException(`Model with ID ${id} not found`);
    }

    return {
      success: true,
      data: { message: 'Model deleted successfully' },
    };
  }
}
