import { createEnum } from 'schemix';

export default createEnum((CombinatorEnum) => {
  CombinatorEnum.addValue('and', { map: '&' }).addValue('or', { map: '|' });
});
