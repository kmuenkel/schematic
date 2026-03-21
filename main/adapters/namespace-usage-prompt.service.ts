import PromptService, { PromptResponse } from './prompt.service';

type Variables = {
  language: string;
  [key: string]: any;
};

type Result = {
  namespace_usage: boolean;
  [key: string]: any;
};

export default class NamespaceUsagePromptService extends PromptService {
  public async generate(variables: Variables) {
    return await super.generate(variables) as Result;
  }

  protected parseResponse(response: PromptResponse): Result {
    const namespaceUsage: string = super.parseResponse(response).content.replace(/^"|"$/g, '');

    return { namespace_usage: namespaceUsage.toLowerCase() === 'yes' };
  }
}
