import PromptService, { PromptResponse } from './prompt.service';
import { Classifier } from '../dtos/classifier.dto.ts';

type Variables = {
  language: string;
  classifiers: Classifier[];
  style_standards: string;
  open_tag_usage: boolean;
  file_map: Record<string, string>
  [key: string]: any;
};

export type Definition = {
  names: {
    given_name: string;
    resolved_name?: string;
    file_name: string;
  };
  language: string;
  code: string;
};

type Result = {
  scaffold_generation: Definition[];
  [key: string]: any;
};

export default class ScaffoldGenerationPromptService extends PromptService {
  public async generate(variables: Variables) {
    return (await super.generate(variables)) as Result;
  }

  protected variableTransform(variables: Variables): Variables | Variables[] {
    const classifiers = variables.classifiers;

    return classifiers.map((classifier) => {
      const newVariables = structuredClone(variables);
      newVariables.classifiers = [classifier];

      return newVariables;
    });
  }

  protected parseResponse(response: PromptResponse): Result {
    const result: string = super.parseResponse(response).content;
    const matches = result.matchAll(/```(?<language>\w+)\s*(?<code>[\s\S]*?)\s*```/g)
    const allMatches = [...matches].map(match => match.groups);

    let scaffold_generation: Definition[] = [];

    for (let i = 0; i < allMatches.length; i++) {
      scaffold_generation.push({
        names: JSON.parse(allMatches[i]?.code ?? '{}'),
        language: allMatches[++i]?.language,
        code: allMatches[i]?.code,
      } as Definition);
    }

    return { scaffold_generation };
  }
}
