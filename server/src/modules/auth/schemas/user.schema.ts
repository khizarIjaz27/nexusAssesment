import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export enum UserRole {
  USER = 'user',
  ADMIN = 'admin',
}

@Schema({ _id: false })
export class OnboardingProfile {
  @Prop()
  goal!: string;

  @Prop()
  audience!: string;

  @Prop()
  level!: 'beginner' | 'intermediate' | 'advanced';

  @Prop()
  budget!: 'personal' | 'startup' | 'enterprise';
}

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, unique: true, trim: true, lowercase: true })
  email!: string;

  @Prop({ required: true, trim: true })
  name!: string;

  @Prop({ required: true, select: false })
  password!: string;

  @Prop({ enum: UserRole, default: UserRole.USER })
  role!: UserRole;

  @Prop()
  avatar?: string;

  @Prop({ default: 'en' })
  preferredLang!: string;

  @Prop({ type: [OnboardingProfile], default: [] })
  onboardingProfile!: OnboardingProfile[];

  @Prop({ type: [String], default: [] })
  favoriteModels!: string[];
}

export type UserDocument = HydratedDocument<User>;
export const UserSchema = SchemaFactory.createForClass(User);
