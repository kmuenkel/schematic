import { createMixin } from 'schemix';

export default function (...fields: string[]) {
  return createMixin((model) => {
    const fieldSet = fields.join(', ');

    model.raw(`@@index([${fieldSet}])`);
  });
}
