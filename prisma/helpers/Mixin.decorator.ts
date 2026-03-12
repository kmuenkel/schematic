import { schema, PrismaModel } from 'schemix';
import { CharFieldOptions } from '../schemix';

let create = require('schemix/dist/util/create');
create.createMixin = function (callback: (Model: PrismaModel) => void): PrismaModel {
  const model = schema!.createMixin();
  callback(model);

  return model;
};

const originalString = PrismaModel.prototype.string;
PrismaModel.prototype.string = function (fieldName: string, options?: CharFieldOptions): PrismaModel {
  const provider = Reflect.get(schema!, 'datasource').provider;
  (options ??= {}).raw = provider !== 'sqlite' && options?.length ? `@database.VarChar(${options.length})` : undefined;
  delete options.length;

  return originalString.call(this, fieldName, options);
};
