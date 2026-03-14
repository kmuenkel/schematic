import { defineConfig } from 'prisma/config';
import { config } from 'dotenv';
import * as db from './config/database';

config();

const dbConfig = db.connection(process.env.NODE_ENV);

export default defineConfig({
  schema: './prisma/schema.prisma',
  migrations: { path: './prisma/migrations' },
  datasource: { url: dbConfig.url },
});
