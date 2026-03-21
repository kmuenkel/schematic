import SourceRootPromptService from './source-root-prompt.service';
import PromptService, { Variables, Result } from './prompt.service';
import NamespaceUsagePromptService from './namespace-usage-prompt.service';
import StyleStandardsPromptService from './style-standards-prompt.service.ts';
import OpenTagUsagePromptService from './open-tag-usage-prompt.service.ts';
import FileNameConventionsPromptService from './file-name-conventions-prompt.service.ts';
import FileMapPromptService from './file-map-prompt.service.ts';
import ScaffoldGenerationPromptService from './scaffold-generation-prompt.service.ts';
import FunctionalityPromptService from './functionality-prompt.service.ts';

export default class PromptStack extends PromptService {
  public stack: PromptService[] = [
    new SourceRootPromptService(),
    new NamespaceUsagePromptService(),
    new StyleStandardsPromptService(),
    new OpenTagUsagePromptService(),
    new FileNameConventionsPromptService(),
    new FileMapPromptService(),
    new ScaffoldGenerationPromptService(),
    new FunctionalityPromptService()
  ];

  public async generate(variables: Variables): Promise<Result> {
    let result: Promise<Variables> | null = null;

    for (const key in this.stack) {
      const promptService = async (variables: Variables) => {
        const result = await this.stack[key].generate(variables);

        return { ...variables, ...result };
      };

      result = result ? result.then<Result>(promptService) : promptService(variables);
    }

    return result!;
  }
}
