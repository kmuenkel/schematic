import { createModel } from 'schemix';
import DateTimeMixin from '../mixins/DateTime.mixin';
import TypeDeclarationModel from './TypeDeclaration.model';
import MethodModel from './Method.model';
import IdMixin from '../mixins/Id.mixin';
import IndexMixin from '../mixins/Index.mixin';
import UuidMixin from '../mixins/Uuid.mixin.ts';

export default createModel((ParameterModel) => {
  ParameterModel.mixin(IdMixin()).mixin(UuidMixin())
    .string('name', { length: 50, optional: true })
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
