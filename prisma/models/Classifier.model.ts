import { createModel } from 'schemix';
import DateTimeMixin from '../mixins/DateTime.mixin';
import IdMixin from '../mixins/Id.mixin';
import ClassifierRelationshipModel from './ClassifierRelationship.model.ts';
import UuidMixin from '../mixins/Uuid.mixin.ts';

export default createModel((ClassifierModel) => {
  ClassifierModel.mixin(IdMixin()).mixin(UuidMixin())
    .string('name')
    .string('type')
    .json('style')
    .string('visibility')
    .boolean('is_static')
    .string('inheritance')
    .unique({ fields: ['name'] })
    .mixin(DateTimeMixin())
    .relation('from_relationships', ClassifierRelationshipModel, {
      name: 'from_relationship',
      list: true,
    })
    .relation('to_relationships', ClassifierRelationshipModel, {
      name: 'to_relationship',
      list: true,
    })
    .map('classifiers');
});
