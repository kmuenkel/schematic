import { createMixin } from 'schemix';

export default function (id: string = 'id') {
  return createMixin((model) => {
    model.bigInt(id, { id: true, default: { autoincrement: true } });
  });
};
