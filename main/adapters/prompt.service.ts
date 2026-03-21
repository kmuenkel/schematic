import { kebabCase, replaceLast } from '../../src/main/utils/string-helpers';
import populateTemplate from './template-reader';
import send from '../adapters/llm-api-adapter';
import api from '../../config/llm-api';
import path from 'path';
import Collection from '../helpers/Collection.ts';

type PromptPayload = {
  type: 'message' | 'image';
  content: string;
};

type PromptResponseId = string;

export type PromptRequest = {
  model: string;
  system_prompt: string;
  input: string | PromptPayload;
  context_length?: number;
  max_output_tokens?: number;
  temperature?: number;
  top_p?: number;
  top_k?: number;
  min_p?: number;
  repeat_penalty?: number;
  reasoning?: 'off' | 'low' | 'medium' | 'high' | 'on';
  store?: boolean;
  previous_response_id?: PromptResponseId;
};

export type PromptResponse = {
  model_instance_id: string;
  output: PromptPayload[];
  stats: {
    input_tokens: number;
    total_output_tokens: number;
    reasoning_output_tokens: number;
    tokens_per_second: number;
    time_to_first_token_seconds: number;
  };
  response_id?: PromptResponseId;
};

export type Variables = Record<string, any>;
export type Result = Variables;

export default abstract class PromptService {
  protected pathName?: string;

  protected getPath() {
    const currentRepositoryName = this.constructor.name;
    const pathName = replaceLast(currentRepositoryName, 'PromptService', '');

    return this.pathName ?? kebabCase(pathName);
  }

  protected async getTemplates(variables: Variables = {}) {
    const action = this.getPath();

    const [systemPrompt, input] = await Promise.all([
      populateTemplate(path.join(action, 'system-prompt.hbs'), variables),
      populateTemplate(path.join(action, 'input.hbs'), variables),
    ]);

    return {
      model: api.model.name,
      system_prompt: systemPrompt,
      input: input,
      context_length: api.model.context_length,
      max_output_tokens: api.model.max_output_tokens,
      top_k: api.model.top_k,
      top_p: api.model.top_p,
      min_p: api.model.min_p,
      repeat_penalty: api.model.repeat_penalty,
      temperature: api.model.temperature,
      store: api.model.store,
      reasoning: api.model.reasoning,
    };
  }

  protected chat(prompt: PromptRequest) {
    return send<PromptResponse>('chat', prompt);
  }

  protected variableTransform(variables: Variables): Variables | Variables[] {
    return variables;
  }

  public async generate(variables: Variables = {}) {
    variables = this.variableTransform(variables);
    const payloads = Array.isArray(variables) ? variables : [variables];
    const results = await Promise.all(payloads.map((payload: Variables) => this.prompt(payload)));

    return Collection.deepMerge(...results) as Variables;
  }

  protected async prompt(variables: Variables) {
    const prompt = await this.getTemplates(variables);
    const result = await this.chat(prompt);

    if (process.env.NODE_ENV === 'development') {
      console.log('Prompt: ', prompt);
      console.log('Result: ', result);
    }

    return this.parseResponse(result);
  }

  protected parseResponse(response: PromptResponse): Variables {
    const content = response.output[0].content;

    return { content };
  }
}
