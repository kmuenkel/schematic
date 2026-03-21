import PromptService, { PromptResponse } from './prompt.service';

type Variables = {
  language: string;
  [key: string]: any;
};

type Result = {
  style_standards: string;
  [key: string]: any;
};

export default class StyleStandardsPromptService extends PromptService {
  public async generate(variables: Variables) {
    return await super.generate(variables) as Result;
  }

  protected parseResponse(response: PromptResponse): Result {
    const styleStandards: string = super.parseResponse(response).content.replace(/^`|`$/g, '');

    return { style_standards: styleStandards };
  }
}
