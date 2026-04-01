import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import * as bcrypt from 'bcrypt';
import { Model } from 'mongoose';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { User, UserDocument } from './schemas/user.schema';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<UserDocument>,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const existingUser = await this.userModel.findOne({ email: dto.email }).exec();
    if (existingUser) {
      throw new ConflictException('Email already registered');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);
    const newUser = await this.userModel.create({
      email: dto.email,
      name: dto.name,
      password: hashedPassword,
      role: 'user',
      preferredLang: dto.preferredLang || 'en',
      avatar: dto.avatar,
      onboardingProfile: [],
      favoriteModels: [],
    });

    const access_token = this.jwtService.sign({
      sub: newUser._id.toString(),
      email: newUser.email,
    });

    return {
      user: this.sanitizeUser(newUser),
      access_token,
    };
  }

  async login(dto: LoginDto) {
    const user = await this.userModel
      .findOne({ email: dto.email })
      .select('+password')
      .exec();

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isValidPassword = await bcrypt.compare(dto.password, user.password);
    if (!isValidPassword) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const access_token = this.jwtService.sign({
      sub: user._id.toString(),
      email: user.email,
    });

    return {
      user: this.sanitizeUser(user),
      access_token,
    };
  }

  async validateUser(email: string) {
    const user = await this.userModel.findOne({ email }).exec();
    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    return this.sanitizeUser(user);
  }

  async findUserById(id: string) {
    const user = await this.userModel.findById(id).exec();
    return user ? this.sanitizeUser(user) : null;
  }

  private sanitizeUser(user: UserDocument) {
    return {
      _id: user._id,
      email: user.email,
      name: user.name,
      avatar: user.avatar,
      preferredLang: user.preferredLang,
      onboardingProfile: user.onboardingProfile,
      favoriteModels: user.favoriteModels,
      role: user.role,
    };
  }
}
