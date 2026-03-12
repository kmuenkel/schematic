import { createModel, PrismaModel } from 'schemix';
import DateTimeMixin from '../mixins/DateTime.mixin';
import TypeDeclarationModel from './TypeDeclaration.model';
import MethodModel from './Method.model';
import PrimaryIndexMixin from '../mixins/PrimaryIndex.mixin';
import IndexMixin from '../mixins/Index.mixin';

// const originalMixin = PrismaModel.prototype.mixin;
// (PrismaModel.prototype as any).mixin = function (model: PrismaModel): PrismaModel {
//   console.log('***TESTING***');
//   return (originalMixin as (model: PrismaModel) => PrismaModel).call(this, model);
// };

export default createModel((ParameterModel) => {
  ParameterModel.mixin(PrimaryIndexMixin())
    .string('name', { optional: true })
    .bigInt('declaration_id')
    .bigInt('member_id')
    .boolean('optional')
    .string('type')
    .string('default', { optional: true })
    .int('order')
    .mixin(DateTimeMixin())
    .mixin(IndexMixin('name'))
    .relation('declaration', TypeDeclarationModel, {
      fields: ['declaration_id'],
      references: ['id'],
    })
    .relation('member', MethodModel, {
      fields: ['member_id'],
      references: ['id'],
    })
    .map('parameters');
});
