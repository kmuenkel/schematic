import { app } from 'electron';
import path from 'path';

export const PROMPT_TEMPLATES_DIR = 'prompt-templates';
export const PROMPT_TEMPLATES_SRC = `main/adapters/${PROMPT_TEMPLATES_DIR}`;
export const PROJECT_ROOT = (current?: string) => app.isPackaged ? process.resourcesPath : current ?? getCallerDir();

export function getCallerDir() {
  const err = new Error();
  const line = err.stack?.split('\n')[2]; // caller's frame
  const match = line?.match(/\((.+):\d+:\d+\)/);
  return path.dirname(match?.[1] ?? '');
}
