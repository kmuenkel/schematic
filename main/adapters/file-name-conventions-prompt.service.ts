import PromptService, { PromptResponse } from './prompt.service';

type Variables = {
  language: string;
  source_root: string;
  [key: string]: any;
};

type Result = {
  file_name_conventions: Record<string, string>;
  [key: string]: any;
};

export default class FileNameConventionsPromptService extends PromptService {
  public async generate(variables: Variables) {
    return (await super.generate(variables)) as Result;
  }

  protected parseResponse(response: PromptResponse): Result {
    const result: string = super.parseResponse(response).content;
    const match = result.match(/```json\s*([\s\S]*?)\s*```/);
    const fileNameConventions = JSON.parse(match![1]) as Result['file_name_conventions'];

    return { file_name_conventions: fileNameConventions };
  }
}
