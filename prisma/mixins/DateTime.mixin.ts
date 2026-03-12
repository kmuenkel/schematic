import { createMixin } from "schemix";

export default function (createdAt: string = 'created_at', updatedAt: string | null = 'updated_at') {
  return createMixin((model) => {
    model.dateTime(createdAt, { default: { now: true } });

    if (updatedAt) {
      model.dateTime(updatedAt, { updatedAt: true });
    }
  });
}
