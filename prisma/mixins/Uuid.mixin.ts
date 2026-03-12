import { createMixin } from 'schemix';
import { StringFieldOptions } from 'schemix/dist/typings/prisma-type-options';
import IndexMixin from './Index.mixin.ts';

export default function (id: string = 'uuid', pk: boolean = false) {
  return createMixin((model) => {
      const options: StringFieldOptions = pk
        ? { id: true, default: { uuid: true } }
        : { default: { uuid: true } };

      model.string(id, options);

      if (!pk) {
        model.unique({ fields: [id] });
      }
  });
}
