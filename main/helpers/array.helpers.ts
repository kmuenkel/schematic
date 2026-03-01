export class ArrayHelper {
  public static search(array: any[], path: string, match: any): boolean {
    const keys = path.split('.');

    for (const item of array) {
      let current = item;

      for (let i = 0; i < keys.length; i++) {
        const key = keys[i];

        if (current === null || current === undefined) {
          break;
        }

        current = current[key];

        if (i === keys.length - 1) {
          if (current === match) {
            return true;
          }
        }
      }
    }

    return false;
  }

  public static toDot(array: any[]): Record<string, any>[] {
    const result: Record<string, any>[] = [];

    for (const item of array) {
      const dotObject: Record<string, any> = {};

      for (const [key, value] of Object.entries(item)) {
        if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
          for (const [subKey, subValue] of Object.entries(value)) {
            dotObject[`${key}.${subKey}`] = subValue;
          }
        } else {
          dotObject[key] = value;
        }
      }

      result.push(dotObject);
    }

    return result;
  }
}
