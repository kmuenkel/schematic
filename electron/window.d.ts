import { apiKey } from './preload';
import type { ElectronApi } from './preload';

declare global {
  interface Window {
    [apiKey]: ElectronApi;
  }
}
