import { createMixin } from 'schemix';

export default function (id: string = 'id', uuid: boolean = false) {
  return createMixin((PrimaryIndex) => {
    if (uuid) {
      PrimaryIndex.string(id, { id: true, default: { uuid: true } });
    } else {
      PrimaryIndex.bigInt(id, { id: true, default: { autoincrement: true } });
    }
  });
};
