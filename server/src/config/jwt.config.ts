import { JwtModuleAsyncOptions } from '@nestjs/jwt';

export const jwtConfig: JwtModuleAsyncOptions = {
  useFactory: async () => ({
    secret: process.env.JWT_SECRET || 'nexusai-dev-secret-change-me-in-production',
    signOptions: {
      expiresIn: (process.env.JWT_EXPIRE || '7d') as `${number}${'s' | 'm' | 'h' | 'd'}`,
    },
  }),
};
