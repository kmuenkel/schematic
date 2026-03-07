// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts

import { contextBridge, ipcRenderer } from 'electron';
import {
  apiRegistry,
  ApiRegistryKey, ApiRegistryMainHandlerReturn,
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

type IpcRendererMethod = (typeof ipcRenderer)[ApiRegistryRenderMethodName];
type IpcRendererMethodReturn = ReturnType<IpcRendererMethod>;
type IpcRendererMethodReturnResolvedToMain<T> = T extends Promise<infer U>
  ? Promise<U extends any ? ApiRegistryMainHandlerReturn : U>
  : (T extends any ? ApiRegistryMainHandlerReturn : T);

type ApiMap = {
  [key in ApiRegistryKey]: (
    ...args: ApiRegistryRenderMethodProperties
  ) => IpcRendererMethodReturnResolvedToMain<IpcRendererMethodReturn>;
};

const mapToRender = (val: ApiRegistryValue, key: ApiRegistryKey) => {
  const handler: IpcRendererMethod = ipcRenderer[val.renderMethod];
  const channel = kebabCase(key);
  const newValue = (...args: any[]): Promise<any> => handler(channel, ...args);

  return { [key]: newValue };
};

const apiKey = 'api';
const api = collect(apiRegistry).meld(mapToRender).getItems() as ApiMap;

contextBridge.exposeInMainWorld(apiKey, api);

export { apiKey };
export type ElectronApi = typeof api;
