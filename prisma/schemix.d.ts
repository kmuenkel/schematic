import 'schemix';
import { StringFieldOptions } from 'schemix/dist/typings/prisma-type-options';

type CharFieldOptions = StringFieldOptions & { length?: number };

declare module 'schemix' {
  interface PrismaModel {
    string(fieldName: string, options?: CharFieldOptions): this;
  }
}
