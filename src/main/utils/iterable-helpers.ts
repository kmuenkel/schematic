export type MapHandler<V = any, K = string> = (key: any, value: any) => { newKey: K; newValue: V } | void;

export const map = (dataStruct: object, handler: MapHandler) =>
  Object.entries(dataStruct).reduce((prev, [key, val]) => {
    const newObj = handler(key, val);

    if (newObj) {
      const { newKey, newValue } = newObj;

      return { ...prev, [newKey]: newValue };
    }

    return prev;
  }, {});
