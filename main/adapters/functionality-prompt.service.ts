import PromptService, { PromptResponse } from './prompt.service';
import { Classifier } from '../dtos/classifier.dto.ts';
import { Definition } from './scaffold-generation-prompt.service';

type Variables = {
  language: string;
  classifiers: Classifier[];
  style_standards: string;
  scaffold_generation: Definition[]
  [key: string]: any;
};

export type Result = {
  functionality: Definition[];
  [key: string]: any;
};

export default class FunctionalityPromptService extends PromptService {
  public async generate(variables: Variables) {
    return (await super.generate(variables)) as Result;
  }

  protected variableTransform(variables: Variables): Variables | Variables[] {
    const scaffolds = variables.scaffold_generation;

    return scaffolds.map((scaffold) => {
      const newVariables = structuredClone(variables);
      newVariables.scaffold_generation = [scaffold];
      newVariables.classifiers = this.classifierDependencies(scaffold, variables.classifiers);

      return newVariables;
    });
  }

  protected classifierDependencies(scaffold: Definition, classifiers: Classifier[]) {
    const [ definitionName, ...namespaceParts ] = scaffold.names.given_name.split('\\').reverse();
    const definitionNamespace = namespaceParts.reverse().join('\\');

    const definitionClassifier = classifiers.filter(
      (classifier) =>
        classifier.classifier_name === definitionName
        && classifier.namespace === definitionNamespace
    )[0];
    const definitionDependencies = definitionClassifier.imports;

    const classifiersById = classifiers.reduce((classifiersById, classifier) => {
      classifiersById[classifier.id] = classifier;

      return classifiersById;
    }, {} as Record<string, Classifier>);

    return definitionDependencies.map((dependency) => classifiersById[dependency.id]);
  }

  protected parseResponse(response: PromptResponse): Result {
    const result: string = super.parseResponse(response).content;
    const matches = result.matchAll(/```(?<language>\w+)\s*(?<code>[\s\S]*?)\s*```/g)
    const allMatches = [...matches].map(match => match.groups);

    let functionality: Definition[] = [];

    for (let i = 0; i < allMatches.length; i++) {
      functionality.push({
        names: JSON.parse(allMatches[i]?.code ?? '{}'),
        language: allMatches[++i]?.language,
        code: allMatches[i]?.code,
      } as Definition);
    }

    return { functionality };
  }
}
