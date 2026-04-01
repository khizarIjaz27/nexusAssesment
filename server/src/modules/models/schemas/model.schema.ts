import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

@Schema({ _id: false })
export class ModelVariation {
  @Prop()
  id?: string;

  @Prop()
  icon?: string;

  @Prop()
  name?: string;

  @Prop()
  tag?: string;

  @Prop()
  desc?: string;

  @Prop()
  ctx?: string;

  @Prop()
  speed?: string;

  @Prop()
  price?: string;

  @Prop()
  updated?: string;

  @Prop()
  badge?: string;

  @Prop({ type: [String], default: [] })
  benefits?: string[];
}

@Schema({ _id: false })
export class ModelComparison {
  @Prop()
  context?: string;

  @Prop()
  input?: string;

  @Prop()
  output?: string;

  @Prop()
  multimodal?: boolean;

  @Prop()
  speed?: string;

  @Prop()
  bestFor?: string;
}

@Schema({ _id: false })
export class PromptExample {
  @Prop()
  useCase?: string;

  @Prop()
  prompt?: string;
}

@Schema({ timestamps: true })
export class ModelEntity {
  @Prop({ required: true, unique: true, index: true })
  id!: string;

  @Prop({ required: true })
  name!: string;

  @Prop()
  icon?: string;

  @Prop()
  bg?: string;

  @Prop({ required: true })
  lab!: string;

  @Prop()
  org?: string;

  @Prop()
  desc?: string;

  @Prop({ type: [String], default: [] })
  tags!: string[];

  @Prop({ default: '' })
  badge!: string;

  @Prop({ default: '' })
  badgeClass!: string;

  @Prop({ default: 0 })
  rating!: number;

  @Prop({ default: 0 })
  reviews!: number;

  @Prop()
  price?: string;

  @Prop({ default: 0 })
  priceStart!: number;

  @Prop({ type: [String], default: [] })
  types!: string[];

  @Prop({ type: [ModelVariation], default: [] })
  variations!: ModelVariation[];

  @Prop({ type: ModelComparison, default: null })
  comparison?: ModelComparison | null;

  @Prop({ type: [PromptExample], default: [] })
  promptExamples!: PromptExample[];

  @Prop({ default: false })
  isFeatured!: boolean;

  @Prop({ default: false })
  isTrending!: boolean;

  @Prop({ default: 0 })
  trendingOrder!: number;
}

export type ModelDocument = HydratedDocument<ModelEntity>;
export const ModelSchema = SchemaFactory.createForClass(ModelEntity);
