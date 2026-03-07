export type MapHandler<V = any, K = string> = (value: any, key: any) => { newKey: K; newValue: V } | void;

export const map = (dataStruct: object, handler: MapHandler) =>
  Object.entries(dataStruct).reduce((prev, [key, val]) => {
    const { newKey, newValue } = handler(val, key) ?? { newKey: key, newValue: val };

    return { ...prev, [newKey]: newValue };
  }, {});
