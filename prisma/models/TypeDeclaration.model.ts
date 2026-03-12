import { createModel } from 'schemix';
import DateTimeMixin from '../mixins/DateTime.mixin';
import PrimaryIndexMixin from '../mixins/PrimaryIndex.mixin';
import CombinatorEnum from '../enums/TypeDeclarationCombinator.enum';
import RelationEnum from '../enums/TypeDeclarationRelation.enum';

export default createModel((TypeDeclarationModel) => {
  TypeDeclarationModel.mixin(PrimaryIndexMixin())
    .enum('combinator', CombinatorEnum)
    .enum('parent_relation', RelationEnum)
    .string('index_name', { optional: true })
    .bigInt('parent_id', { optional: true })
    .mixin(DateTimeMixin())
    .relation('parent', TypeDeclarationModel, {
      name: 'type_declaration',
      optional: true,
      fields: ['parent_id'],
      references: ['id'],
    })
    .relation('type_declarations', TypeDeclarationModel, {
      name: 'type_declaration',
      list: true
    })
    .map('type_declarations');
});
