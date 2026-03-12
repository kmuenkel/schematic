import { createModel } from 'schemix';
import DateTimeMixin from '../mixins/DateTime.mixin';
import ClassifierModel from './Classifier.model';
import IdMixin from '../mixins/Id.mixin';
import UuidMixin from '../mixins/Uuid.mixin.ts';

export default createModel((ClassifierRelationshipModel) => {
  ClassifierRelationshipModel.mixin(IdMixin()).mixin(UuidMixin())
    .string('type')
    .bigInt('from_classifier_id')
    .bigInt('to_classifier_id')
    .json('style')
    .mixin(DateTimeMixin())
    .relation('from_classifier', ClassifierModel, {
      name: 'from_relationship',
      fields: ['from_classifier_id'],
      references: ['id']
    })
    .relation('to_classifier', ClassifierModel, {
      name: 'to_relationship',
      fields: ['to_classifier_id'],
      references: ['id']
    })
    .map('classifier_relationship');
});
