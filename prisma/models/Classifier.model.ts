import { createModel, PrismaModel } from 'schemix';
import DateTimeMixin from '../mixins/DateTime.mixin';
import PrimaryIndexMixin from '../mixins/PrimaryIndex.mixin';
import ClassifierRelationshipModel from './ClassifierRelationship.model.ts';

export default createModel((ClassifierModel) => {
  ClassifierModel.mixin(PrimaryIndexMixin())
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
