import { ipcMain, ipcRenderer, IpcMainInvokeEvent } from 'electron';
import { UMLModel } from '../src/main';

// Example usage
const debugLog = (event: IpcMainInvokeEvent, model: UMLModel) => {
  console.log('LOG:', model);
  return true;
};

type Function = (...args: any[]) => any;
type MethodOf<T> = {
  [K in keyof T]: T[K] extends Function ? K : never;
}[keyof T];

interface ApiRegistry {
  [key: string]: {
    mainMethod: keyof typeof ipcMain;
    mainHandler: (event: IpcMainInvokeEvent, ...args: any[]) => any;
    renderMethod: MethodOf<typeof ipcRenderer>;
  };
}

export const apiRegistry = {
  debugLog: {
    mainMethod: 'handle',
    mainHandler: debugLog,
    renderMethod: 'invoke',
  },
} satisfies ApiRegistry;

type DropFirst<T extends any[]> = T extends [any, ...infer Rest] ? Rest : never;

export type ApiRegistryKey = keyof typeof apiRegistry;
export type ApiRegistryValue = (typeof apiRegistry)[ApiRegistryKey];

export type ApiRegistryRenderMethodName = ApiRegistryValue['renderMethod'];
export type ApiRegistryRenderMethodProperties = DropFirst<ApiRegistryMainHandlerProperties>;

export type ApiRegistryMainHandler = ApiRegistryValue['mainHandler'];
export type ApiRegistryMainHandlerProperties = Parameters<ApiRegistryMainHandler>;
export type ApiRegistryMainHandlerReturn = ReturnType<ApiRegistryMainHandler>;
