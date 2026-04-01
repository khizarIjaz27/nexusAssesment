import { MongooseModuleAsyncOptions } from '@nestjs/mongoose';

export const databaseConfig: MongooseModuleAsyncOptions = {
  useFactory: async () => ({
    uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/nexusai',
  }),
};
