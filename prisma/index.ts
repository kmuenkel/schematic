/// <reference path="./schemix.d.ts" />
import { createSchema } from 'schemix';
import * as db from '../config/database';
import {
  PrismaDataSourceOptions,
  PrismaDataSourceProvider,
  PrismaDataSourceRelationMode,
} from 'schemix/dist/typings/prisma-datasource';
import './helpers/Mixin.decorator';
import { config } from 'dotenv';

config();

const dbConfig = db.connection(process.env.NODE_ENV);
const relationMode: PrismaDataSourceRelationMode = dbConfig.url.includes('prdb') ? 'prisma' : 'foreignKeys';
const datasource: Omit<PrismaDataSourceOptions, 'url'> = {
  provider: dbConfig.dialect as PrismaDataSourceProvider,
  relationMode: relationMode,
};

createSchema({
  basePath: __dirname,
  datasource: datasource as any,
  generator: { provider: 'prisma-client-js' },
}).export(__dirname, 'schema');
