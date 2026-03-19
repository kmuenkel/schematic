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
  model: {
    name: string;
    context_length: number;
    max_output_tokens: number;
    top_k: number;
    top_p: number;
    min_p: number;
    repeat_penalty: number;
    temperature: number;
    store: boolean;
    reasoning: 'off' | 'low' | 'medium' | 'high' | 'on' | undefined;
  };
  scheme: ApiScheme;
  host: string;
  port: number;
  actions: Record<ApiActionName, ApiAction>;
};

export default llmApiConfig;
