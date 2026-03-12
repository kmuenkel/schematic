import { createModel } from 'schemix';
import DateTimeMixin from '../mixins/DateTime.mixin';
import ClassifierModel from './Classifier.model';
import PrimaryIndexMixin from '../mixins/PrimaryIndex.mixin';
import IndexMixin from '../mixins/Index.mixin';

export default createModel((MethodModel) => {
  MethodModel.mixin(PrimaryIndexMixin())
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
