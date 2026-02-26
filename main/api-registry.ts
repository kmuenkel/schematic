import { ipcMain, ipcRenderer, IpcMainInvokeEvent } from 'electron';

// Example usage
const debugLog = (event: IpcMainInvokeEvent, ...args: any[]) => {
  console.log('LOG:', args);
  return true;
};

type MethodKeys<T> = {
  [K in keyof T]: T[K] extends (...args: any[]) => any ? K : never;
}[keyof T];

interface ApiRegistry {
  [key: string]: {
    mainMethod: keyof typeof ipcMain;
    mainHandler: (event: IpcMainInvokeEvent, ...args: any[]) => any;
    renderMethod: MethodKeys<typeof ipcRenderer>;
  };
}

export const apiRegistry = {
  debugLog: {
    mainMethod: 'handle',
    mainHandler: debugLog,
    renderMethod: 'invoke',
  },
} satisfies ApiRegistry;

export type ApiRegistryKey = keyof typeof apiRegistry;
export type ApiRegistryValue = (typeof apiRegistry)[ApiRegistryKey];
export type ApiRegistryRenderMethod = NonNullable<ApiRegistryValue['renderMethod']>;
