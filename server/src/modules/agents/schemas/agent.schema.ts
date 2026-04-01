import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

@Schema({ timestamps: true })
export class AgentEntity {
  @Prop({ required: true, unique: true, index: true })
  id!: string;

  @Prop({ required: true, trim: true })
  name!: string;

  @Prop({ required: true, index: true })
  modelId!: string;

  @Prop({ required: true })
  systemPrompt!: string;

  @Prop({ type: [String], default: [] })
  tools!: string[];

  @Prop({ default: true })
  isActive!: boolean;

  @Prop()
  ownerId?: string;

  @Prop()
  ownerEmail?: string;
}

export type AgentDocument = HydratedDocument<AgentEntity>;
export const AgentSchema = SchemaFactory.createForClass(AgentEntity);
