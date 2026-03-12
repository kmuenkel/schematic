import { createEnum } from 'schemix';

export default createEnum((RelationEnum) => {
  RelationEnum.addValue('key').addValue('value');
});
