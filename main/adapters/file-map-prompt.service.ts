import PromptService, { PromptResponse } from './prompt.service';
import { UMLModel } from '../../src/main';
import { Classifier } from '../dtos/classifier.dto.ts';

type Variables = {
  language: string;
  classifiers: Classifier[];
  source_root: string;
  file_name_conventions: Record<string, string>;
  model: UMLModel;
  [key: string]: any;
};

type Result = {
  file_map: Record<string, string>
  [key: string]: any;
};

export default class FileMapPromptService extends PromptService {
  public async generate(variables: Variables) {
    return (await super.generate(variables)) as Result;
  }

  protected parseResponse(response: PromptResponse): Result {
    const result: string = super.parseResponse(response).content;
    const match = result.match(/```json\s*([\s\S]*?)\s*```/);
    const fileMap = JSON.parse(match![1]) as Result['file_map'];

    return { file_map: fileMap };
  }
}
