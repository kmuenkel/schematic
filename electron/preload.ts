// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts

import { contextBridge, ipcRenderer } from 'electron';
import { apiRegistry, ApiRegistryKey, ApiRegistryRenderMethod, ApiRegistryValue } from '../main/api-registry';
import { kebabCase } from '../src/main/utils/string-helpers';
import { MapHandler, map } from '../src/main/utils/iterable-helpers';

console.log('Preload running...');
console.log('ENV:', process.env.NODE_ENV);

// const api = {
//   debugLog: (...args: any[]): Promise<boolean> => ipcRenderer.invoke('debug-log', ...args),
// };

/*****/

type IpcRendererMethod = typeof ipcRenderer[ApiRegistryRenderMethod];
type IpcRendererMethodReturn = ReturnType<IpcRendererMethod>;
type ApiMap = { [key in ApiRegistryKey]: (...args: any[]) => IpcRendererMethodReturn };

type ApiRendererValue = ApiMap[ApiRegistryKey];
type ApiRendererMapHandler = MapHandler<ApiRendererValue, ApiRegistryKey>;

const mapToRender: ApiRendererMapHandler = (key: ApiRegistryKey, val: ApiRegistryValue) => {
  const handler = ipcRenderer[val.renderMethod];
  const channel = kebabCase(key);
  const newValue = (...args: any[]): Promise<any> => handler(channel, ...args);

  return { newKey: key, newValue };
};

const apiKey = 'api';
const api = map(apiRegistry, mapToRender) as ApiMap;

contextBridge.exposeInMainWorld(apiKey, api);

export { apiKey };
export type ElectronApi = typeof api;
