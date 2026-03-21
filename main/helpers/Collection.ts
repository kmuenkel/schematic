type Key = string | number;
type ItemArray<T> = T[];
type ItemRecord<T, K extends Key = Key> = Record<K, T>;
type Items<T, K extends Key = Key> = ItemArray<T> | ItemRecord<T, K>;
type Item<T> = T extends Array<T> ? ItemArray<T> : ItemRecord<T>;

export type GroupedBy<T, Keys extends string[] = string[]> = Keys extends [infer K extends string, ...infer Rest extends string[]]
  ? Record<K, GroupedBy<T, Rest>> : T;

export const isRecord = <T>(object: unknown): object is ItemRecord<T> =>
  typeof object === 'object' && object !== null && object?.constructor === {}.constructor;

export const isArray = <T>(array: unknown): array is ItemArray<T> => Array.isArray(array);

export class InvalidItemException extends Error {
  items: Items<any> | null = null;
  given: any = null;
}

export default class Collection<T = any, KT extends Key = Key> implements IterableIterator<T> {
  private index: number = 0;
  private keys: (Key)[] = [];
  private items: Items<T> = {};

  constructor(items: typeof this.items = []) {
    this.setItems(items);

    return new Proxy(this, {
      get(self, key, proxy) {
        const typedKey = isArray(self.getItems()) ? Number(key) : String(key);
        const keyIsMethod = key in Object.getPrototypeOf(self);
        const keyIsProperty = Object.prototype.hasOwnProperty.call(self, key);

        return keyIsMethod || keyIsProperty ? Reflect.get(self, key, proxy) : self.getItem(typedKey);
      },
      set(self, key, value, proxy) {
        const typedKey = isArray(self.getItems()) ? Number(key) : String(key);
        const keyIsProperty = Object.prototype.hasOwnProperty.call(self, key);

        if (keyIsProperty) {
          return Reflect.set(self, key, value, proxy);
        }

        self.setItem(value, typedKey);

        return true;
      },
    });
  }

  [Symbol.iterator](): IterableIterator<T> {
    this.index = 0;

    return this;
  }

  next(...[generatorValue]: [] | [any]): IteratorResult<T> {
    const done = this.index >= this.keys.length;
    const key = this.keys[this.index++];

    const value = isArray<T>(this.items) ? this.items[Number(key)] : this.items[String(key)];

    return { value, done };
  }

  return?(value?: any): IteratorResult<T> {
    this.index = this.keys.length;

    return { value, done: true };
  }

  throw?(e?: any): IteratorResult<T, any> {
    this.index = this.keys.length;

    throw e;
  }

  setItems<N = T>(items: Items<N>) {
    this.keys = isRecord<N>(items) ? Object.entries(items as Record<string, N>).map(([key]) => key) : [...items.keys()];

    this.items = items as unknown as Items<T>;

    return this as unknown as Collection<N>;
  }

  getItems = () => this.items;

  getKeys = () => this.keys;

  getItem(key: Key): T {
    return isArray<T>(this.items) ? this.items[Number(key)] : this.items[String(key)];
  }

  *each() {
    if (isArray<T>(this.items)) {
      for (const key of this.keys) {
        const entry = [Number(key), this.items[Number(key)]] as [number, T];

        yield entry;
      }

      return;
    }

    for (const entry of Object.entries(this.items)) {
      yield entry;
    }
  }

  meld<N = T, K extends KT = KT>(
    callback: (value: T, key: K) => Item<N> | void,
  ): Collection<N> {
    const initialItems: Items<N> = isArray<T>(this.items) ? [] : {};
    const newItems: Items<N> = [...this.each()].reduce((items, [key, value]) => {
      const newItem = callback(value, key as K);

      if (isArray<N>(newItem) && isArray<N>(items)) {
        return [...items, ...newItem] as ItemArray<N>;
      } else if (isRecord<N>(newItem) && isRecord<N>(items)) {
        return { ...items, ...newItem } as ItemRecord<N>;
      }

      return items;
    }, initialItems);

    // return this.setItems(newItems as unknown as Items<T>) as unknown as Collection<N>;
    // return new Collection<N>(newItems);
    return this.setItems(newItems);
  }

  public static groupBy<T, Keys extends string[] = string[]>(items: Record<string, T>, fieldName: (keyof T & string) | string, defaultValue: string = '_root') {
    return Object.entries(items).reduce((itemsByType, [index, item]) => {
      const fieldNames = fieldName.split('.');
      let nestedValue = item as any;

      do {
        const nestedFieldName = fieldNames.shift();
        nestedValue = nestedFieldName ? (nestedValue[nestedFieldName] ?? defaultValue) : defaultValue;
      } while (fieldNames.length);

      (itemsByType as any)[nestedValue] ??= {};
      (itemsByType as any)[nestedValue][index] = item;

      return itemsByType;
    }, {} as GroupedBy<T, Keys>);
  }

  public static deepMerge(...sources: any[]): any {
    return sources.reduce((target, source) => {
      if (Array.isArray(target) && Array.isArray(source)) return [...target, ...source];
      if (target === null || typeof target !== 'object') return source;
      if (source === null || typeof source !== 'object') return target;

      const merged = { ...target };

      for (const key in source) {
        const itemIsArray = source[key] && Array.isArray(source[key]);
        const itemIsRecord = source[key] && typeof source[key] === 'object';// && !itemIsArray;

        merged[key] = itemIsRecord ? this.deepMerge(merged[key], source[key]) : source[key];
        // merged[key] = itemIsArray ? [...merged[key], ...source[key]] : merged[key];
      }

      return merged;
    });
  }

  public static collapse<T = any, D extends number = 0>(items: Record<string, Record<string, T>>, depth: D = 0 as D): Record<string, T> {
    depth = Math.max(depth, 0) as D;

    const dropLevel = (items: Record<string, T>, [_, item]: [string, Record<string, T>]) => Collection.deepMerge(items, item);
    const collapsed = Object.entries(items).reduce(dropLevel, {} as Record<string, T>);

    return depth ? this.collapse(collapsed as Record<string, T extends Record<string, any> ? T : never>, --depth) : collapsed;
  }

  setItem(value: T): void;
  setItem(value: T, key: Key): void;
  setItem(value: T, key?: Key | (typeof this.items extends Array<T> ? undefined : never)) {
    if (isRecord<T>(this.items) && key !== undefined) {
      this.items[String(key)] = value;
    } else if (isArray<T>(this.items)) {
      key !== undefined ? (this.items[Number(key)] = value) : this.items.push(value);
    } else {
      this.throwInvalidItemException(key);
    }

    return this.setItems(this.items);
  }

  removeItem(key: Key) {
    if (isArray<T>(this.items)) {
      delete this.items[Number(key)];
    } else {
      delete this.items[String(key)];
    }

    return this.setItems(this.items);
  }

  throwInvalidItemException(given?: any): never {
    const error = new InvalidItemException('Parameter mismatch with current set.');
    error.items = this.items;
    error.given = given;

    throw error;
  }
}

export const collect = <T, KT extends Key = Key>(items: Items<T> = []) => new Collection<T, KT>(items);
