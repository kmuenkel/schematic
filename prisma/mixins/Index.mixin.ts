import { createMixin } from 'schemix';

export default function (...fields: string[]) {
  return createMixin((Index) => {
    const fieldSet = fields.join(', ');

    Index.raw(`@@index([${fieldSet}])`);
  });
}
