import PromptService, { PromptResponse } from './prompt.service';

type Variables = {
  language: string;
  [key: string]: any;
};

type Result = {
  open_tag_usage: boolean;
  [key: string]: any;
};

export default class OpenTagUsagePromptService extends PromptService {
  public async generate(variables: Variables) {
    return (await super.generate(variables)) as Result;
  }

  protected parseResponse(response: PromptResponse): Result {
    const openTagUsage: string = super.parseResponse(response).content.replace(/^"|"$/g, '');

    return { open_tag_usage: openTagUsage.toLowerCase() === 'yes' };
  }
}
