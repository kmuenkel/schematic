// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts

import { contextBridge, ipcRenderer } from 'electron';
import {
  apiRegistry,
  ApiRegistryKey,
  ApiRegistryMainHandlerReturn,
  ApiRegistryRenderMethodName,
  ApiRegistryRenderMethodProperties,
  ApiRegistryValue,
} from '../main/api-registry';
import { kebabCase } from '../src/main/utils/string-helpers';
import { collect } from '../main/helpers/Collection';

console.log('Preload running...');
console.log('ENV:', process.env.NODE_ENV);

// const api = {
//   debugLog: (...args: any[]): Promise<boolean> => ipcRenderer.invoke('debug-log', ...args),
// };

/*****/

type IsAny<T> = 0 extends 1 & T ? true : false;
type IpcRendererMethod<K extends ApiRegistryKey> = (typeof ipcRenderer)[ApiRegistryRenderMethodName<K>];
type IpcRendererMethodReturn<K extends ApiRegistryKey> = ReturnType<IpcRendererMethod<K>>;
type PromiseResolution<T> = T extends Promise<infer U> ? PromiseResolution<U> : T;
type IpcRendererMethodReturnResolvedToMain<T, K extends ApiRegistryKey> = T extends Promise<infer U>
    ? Promise<IsAny<U> extends true ? PromiseResolution<ApiRegistryMainHandlerReturn<K>> : U>
    : IsAny<T> extends true ? ApiRegistryMainHandlerReturn<K> : PromiseResolution<T>;

type ApiMap = {
  [K in ApiRegistryKey]: (
    ...args: ApiRegistryRenderMethodProperties<K>
  ) => IpcRendererMethodReturnResolvedToMain<IpcRendererMethodReturn<K>, K>;
};

const mapToRender = <K extends ApiRegistryKey>(val: ApiRegistryValue<K>, key: K) => {
  const handler: IpcRendererMethod<K> = ipcRenderer[val.renderMethod];
  const channel = kebabCase(key);
  const newValue = (...args: any[]): Promise<any> => handler(channel, ...args);

  return { [key]: newValue };
};

const apiKey = 'api';
const api = collect<ApiRegistryValue<ApiRegistryKey>, ApiRegistryKey>(apiRegistry).meld(mapToRender).getItems() as ApiMap;

contextBridge.exposeInMainWorld(apiKey, api);

export { apiKey };
export type ElectronApi = typeof api;
