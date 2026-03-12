import { createModel } from 'schemix';
import DateTimeMixin from '../mixins/DateTime.mixin';
import ClassifierModel from './Classifier.model';
import TypeDeclarationModel from './TypeDeclaration.model';
import IndexMixin from '../mixins/Index.mixin';
import IdMixin from '../mixins/Id.mixin';
import UuidMixin from '../mixins/Uuid.mixin.ts';

export default createModel((MemberModel) => {
  MemberModel.mixin(IdMixin()).mixin(UuidMixin())
    .string('name')
    .boolean('optional')
    .string('default', { optional: true })
    .string('type')
    .bigInt('classifier_id')
    .bigInt('declaration_id')
    .boolean('is_static')
    .boolean('is_readonly')
    .string('attribute', { optional: true })
    .mixin(DateTimeMixin())
    .mixin(IndexMixin('name'))
    .relation('classifier', ClassifierModel, {
      fields: ['classifier_id'],
      references: ['id'],
    })
    .relation('declaration', TypeDeclarationModel, {
      fields: ['declaration_id'],
      references: ['id'],
    })
    .map('members');
});
