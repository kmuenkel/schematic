import { createModel } from 'schemix';
import DateTimeMixin from '../mixins/DateTime.mixin';
import ClassifierModel from './Classifier.model';
import IdMixin from '../mixins/Id.mixin';
import IndexMixin from '../mixins/Index.mixin';
import UuidMixin from '../mixins/Uuid.mixin.ts';

export default createModel((MethodModel) => {
  MethodModel.mixin(IdMixin()).mixin(UuidMixin())
    .string('name')
    .string('visibility')
    .bigInt('classifier_id')
    .boolean('is_static')
    .string('inheritance')
    .mixin(DateTimeMixin())
    .mixin(IndexMixin('name'))
    .relation('classifier', ClassifierModel, {
      fields: ['classifier_id'],
      references: ['id'],
    })
    .map('methods');
});
