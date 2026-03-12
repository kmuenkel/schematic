import { schema, PrismaModel } from 'schemix';

let create = require('schemix/dist/util/create');
create.createMixin = function (callback: (Model: PrismaModel) => void): PrismaModel {
  const model = schema!.createMixin();
  callback(model);

  return model;
};
