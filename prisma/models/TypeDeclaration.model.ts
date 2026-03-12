import { createModel } from 'schemix';
import DateTimeMixin from '../mixins/DateTime.mixin';
import IdMixin from '../mixins/Id.mixin';
import CombinatorEnum from '../enums/TypeDeclarationCombinator.enum';
import RelationEnum from '../enums/TypeDeclarationRelation.enum';
import UuidMixin from '../mixins/Uuid.mixin.ts';

export default createModel((TypeDeclarationModel) => {
  TypeDeclarationModel.mixin(IdMixin()).mixin(UuidMixin())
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
