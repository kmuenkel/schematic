import { createModel } from 'schemix';
import DateTimeMixin from '../mixins/DateTime.mixin';
import IndexMixin from '../mixins/Index.mixin';
import IdMixin from '../mixins/Id.mixin';
import UuidMixin from '../mixins/Uuid.mixin.ts';

export default createModel((GroupModel) => {
  GroupModel.mixin(IdMixin()).mixin(UuidMixin())
    .string('name')
    .bigInt('parent_id', { optional: true })
    .string('type')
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
