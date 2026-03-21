import PromptService, { PromptResponse } from './prompt.service';

type Variables = {
  language: string;
  [key: string]: any;
};

type Result = {
  source_root: string;
  [key: string]: any;
};

export default class SourceRootPromptService extends PromptService {
  public async generate(variables: Variables) {
    return await super.generate(variables) as Result;
  }

  protected parseResponse(response: PromptResponse): Result {
    const sourceRoot = super.parseResponse(response).content.replace(/^`|`$/g, '');

    return { source_root: sourceRoot };
  }
}
