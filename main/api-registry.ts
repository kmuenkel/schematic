import { ipcMain, ipcRenderer, IpcMainInvokeEvent } from 'electron';
import { UMLModel } from '../src/main';
import { GenerationController } from './controllers/generation.controller.ts';

// Example usage
const debugLog = (event: IpcMainInvokeEvent, model: UMLModel) => {
  console.log('LOG:', model);
  return true;
};

type Function = (...args: any[]) => any;
type MethodOf<T> = { [K in keyof T]: T[K] extends Function ? K : never }[keyof T];

interface ApiRegistry {
  [key: string]: {
    mainMethod: keyof typeof ipcMain;
    mainHandler: (event: IpcMainInvokeEvent, ...args: any[]) => any;
    renderMethod: MethodOf<typeof ipcRenderer>;
  };
}

// const config = {
//   debugLog: debugLog,
//   generate: new GenerationController().generate,
// } satisfies ApiRegistry | { [key: string]: ApiRegistry[string]['mainHandler'] };
//
// export const apiRegistry = Object.entries(config).reduce((registry: any, [key, value]) => {
//   registry[key] = {
//     mainMethod: value.mainMethod ?? 'handle',
//     mainHandler: typeof value === 'function' ? value : value.mainHandler,
//     renderMethod: value.renderMethod ?? 'invoke',
//   };
//
//   return registry;
// }, {}) as {
//   [K in keyof typeof config]: {
//     mainMethod: (typeof config)[K] extends { mainMethod: infer H } ? H : 'handle';
//     mainHandler: (typeof config)[K] extends { mainHandler: infer H } ? H : (typeof config)[K];
//     renderMethod: (typeof config)[K] extends { renderMethod: infer H } ? H : 'invoke';
//   };
// } satisfies ApiRegistry;

const generationController = new GenerationController()

export const apiRegistry = {
  debugLog: {
    mainMethod: 'handle',
    mainHandler: debugLog,
    renderMethod: 'invoke',
  },
  generate: {
    mainMethod: 'handle',
    mainHandler: generationController.generate.bind(generationController),
    renderMethod: 'invoke',
  },
} satisfies ApiRegistry;

type DropFirst<T extends any[]> = T extends [any, ...infer Rest] ? Rest : never;

export type ApiRegistryKey = keyof typeof apiRegistry;
export type ApiRegistryValue<K extends ApiRegistryKey> = (typeof apiRegistry)[K];

export type ApiRegistryMainHandler<K extends ApiRegistryKey> = ApiRegistryValue<K>['mainHandler'];
export type ApiRegistryRenderMethodName<K extends ApiRegistryKey> = ApiRegistryValue<K>['renderMethod'];

export type ApiRegistryMainHandlerProperties<K extends ApiRegistryKey> = Parameters<ApiRegistryMainHandler<K>>;
export type ApiRegistryRenderMethodProperties<K extends ApiRegistryKey> = DropFirst<ApiRegistryMainHandlerProperties<K>>;

export type ApiRegistryMainHandlerReturn<K extends ApiRegistryKey> = ReturnType<ApiRegistryMainHandler<K>>;
