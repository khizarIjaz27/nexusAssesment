import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateAgentDto } from './dto/create-agent.dto';
import { UpdateAgentDto } from './dto/update-agent.dto';
import { AgentDocument, AgentEntity } from './schemas/agent.schema';

type UserContext = {
  _id?: string;
  id?: string;
  email?: string;
  role?: string;
};

@Injectable()
export class AgentsService {
  constructor(
    @InjectModel(AgentEntity.name)
    private readonly agentModel: Model<AgentDocument>,
  ) {}

  private buildOwnerFilter(user?: UserContext) {
    if (!user?.email) {
      throw new ForbiddenException('Authentication required');
    }

    return {
      ownerEmail: user.email,
    };
  }

  async findAll(user?: UserContext): Promise<any> {
    const filter = this.buildOwnerFilter(user);
    const agents = await this.agentModel
      .find(filter)
      .sort({ updatedAt: -1 })
      .lean();

    return {
      success: true,
      data: agents.map((agent) => ({
        ...agent,
        id: agent.id,
      })),
    };
  }

  async create(dto: CreateAgentDto, user?: UserContext): Promise<any> {
    const filter = this.buildOwnerFilter(user);
    const newAgent = await this.agentModel.create({
      id: `agent_${Date.now()}`,
      name: dto.name,
      modelId: dto.modelId,
      systemPrompt: dto.systemPrompt,
      tools: dto.tools ?? [],
      isActive: dto.isActive ?? true,
      ownerId: user?._id?.toString() ?? user?.id,
      ownerEmail: filter.ownerEmail,
    });

    return {
      success: true,
      data: newAgent.toObject(),
    };
  }

  async update(id: string, dto: UpdateAgentDto, user?: UserContext): Promise<any> {
    const filter = this.buildOwnerFilter(user);
    const updated = await this.agentModel.findOneAndUpdate(
      { id, ...filter },
      {
        ...(dto.name !== undefined ? { name: dto.name } : {}),
        ...(dto.modelId !== undefined ? { modelId: dto.modelId } : {}),
        ...(dto.systemPrompt !== undefined ? { systemPrompt: dto.systemPrompt } : {}),
        ...(dto.tools !== undefined ? { tools: dto.tools } : {}),
        ...(dto.isActive !== undefined ? { isActive: dto.isActive } : {}),
      },
      { new: true },
    ).lean();

    if (!updated) {
      throw new NotFoundException(`Agent with ID ${id} not found`);
    }

    return {
      success: true,
      data: updated,
    };
  }

  async delete(id: string, user?: UserContext): Promise<any> {
    const filter = this.buildOwnerFilter(user);
    const deleted = await this.agentModel.findOneAndDelete({ id, ...filter }).lean();

    if (!deleted) {
      throw new NotFoundException(`Agent with ID ${id} not found`);
    }

    return {
      success: true,
      data: { message: 'Agent deleted successfully' },
    };
  }
}
