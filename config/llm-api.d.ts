export type ApiVerb = 'GET' | 'POST';
export type ApiScheme = 'http' | 'https';

type ApiHeader = {
  name: string;
  value: string | string[];
};

type ApiAction = {
  verb: ApiVerb;
  path: string;
  headers: ApiHeader[];
};

type ApiActionName = 'chat' | 'list' | 'load' | 'download' | 'unload' | 'status';

declare const llmApiConfig: {
  model: string;
  scheme: ApiScheme;
  host: string;
  port: number;
  actions: Record<ApiActionName, ApiAction>;
};

export default llmApiConfig;
