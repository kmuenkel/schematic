import { createModel } from 'schemix';
import DateTimeMixin from '../mixins/DateTime.mixin';
import IndexMixin from '../mixins/Index.mixin';
import PrimaryIndexMixin from '../mixins/PrimaryIndex.mixin';

export default createModel((GroupModel) => {
  GroupModel.mixin(PrimaryIndexMixin())
    .string('name')
    .bigInt('parent_id', { optional: true })
    .string('group_type')
    .json('style', { optional: true })
    .mixin(DateTimeMixin())
    .mixin(IndexMixin('name'))
    .relation('parent', GroupModel, {
      name: 'group',
      optional: true,
      fields: ['parent_id'],
      references: ['id'],
    })
    .relation('groups', GroupModel, {
      name: 'group',
      list: true
    })
    .map('groups');
});
