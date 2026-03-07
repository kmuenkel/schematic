type ItemArray<T> = T[];
type ItemRecord<T> = Record<string | number, T>;
type Items<T> = ItemArray<T> | ItemRecord<T>;
type Item<T> = T extends Array<T> ? ItemArray<T> : ItemRecord<T>;

export const isRecord = <T>(object: unknown): object is ItemRecord<T> =>
  typeof object === 'object' && object !== null && object?.constructor === {}.constructor;

export const isArray = <T>(array: unknown): array is ItemArray<T> => Array.isArray(array);

export class UnexpectedHandlerReturn extends Error {
  items: Items<any> | null = null;
  given: any = null;
}

export default class Collection<T = any> implements IterableIterator<T> {
  private index: number = 0;
  private keys: (number | string)[] = [];
  private items: Items<T> = {};

  constructor(items: typeof this.items = []) {
    this.setItems(items);

    return new Proxy(this, {
      get(self, key, proxy) {
        const typedKey = isArray(self.getItems()) ? Number(key) : String(key);
        const keyIsMethod = key in Object.getPrototypeOf(self);
        const keyIsProperty = Object.prototype.hasOwnProperty.call(self, key);

        return keyIsMethod || keyIsProperty ? Reflect.get(self, key, proxy) : self.get(typedKey);
      },
      set(self, key, value, proxy) {
        const typedKey = isArray(self.getItems()) ? Number(key) : String(key);
        const keyIsProperty = Object.prototype.hasOwnProperty.call(self, key);

        if (keyIsProperty) {
          return Reflect.set(self, key, value, proxy);
        }

        self.set(typedKey, value);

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

  get(key: string | number): T {
    return isArray<T>(this.items) ? this.items[Number(key)] : this.items[String(key)];
  }

  set(key: string | number, value: any) {
    if (isArray<T>(this.items)) {
      this.items[Number(key)] = value;

      return;
    }

    this.items[String(key)] = value;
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

  meld<N = T, K extends (string | number) = string | number>(callback: (value: T, key: K) => Item<N> | void): Collection<N> {
    const initialItems: Items<N> = isArray<T>(this.items) ? [] : {};
    const newItems: Items<N> = [...this.each()].reduce((items, [key, value]) => {
      const newItem = callback(value, key as K);

      if (isArray<N>(newItem) && isArray<N>(items)) {
        return [...items, ...newItem] as ItemArray<N>;
      } else if (isRecord<N>(newItem) && isRecord<N>(items)) {
        return { ...items, ...newItem } as ItemRecord<N>;
      } else if (newItem === undefined) {
        return items;
      }

      this.throwHandlerException(newItem);
    }, initialItems);

    // return this.setItems(newItems as unknown as Items<T>) as unknown as Collection<N>;
    // return new Collection<N>(newItems);
    return this.setItems(newItems);
  }

  setItem(value: T, key?: string | number | (typeof this.items extends Array<T> ? null : never)) {
    if (isArray<T>(this.items)) {
      if (key !== null) {
        this.items[Number(key)] = value;
      } else {
        this.items.push(value);
      }
    } else {
      this.items[String(key)] = value;
    }

    return this.setItems(this.items);
  }

  removeItem(key: string | number) {
    if (isArray<T>(this.items)) {
      delete this.items[Number(key)];
    } else {
      delete this.items[String(key)];
    }

    return this.setItems(this.items);
  }

  throwHandlerException(given?: any): never {
    const error = new UnexpectedHandlerReturn('Handler return type mismatch with collection items.');
    error.items = this.items;
    error.given = given;

    throw error;
  }
}

export const collect = <T>(items: Items<T> = []) => new Collection<T>(items);
