import { createMixin } from "schemix";

export default function (createdAt: string = 'created_at', updatedAt: string | null = 'updated_at') {
  return createMixin((DateTimeMixin) => {
    DateTimeMixin.dateTime(createdAt, { default: { now: true } });

    if (updatedAt) {
      DateTimeMixin.dateTime(updatedAt, { updatedAt: true });
    }
  });
}
