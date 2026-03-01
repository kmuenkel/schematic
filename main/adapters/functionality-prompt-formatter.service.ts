import { PromptFormatter } from './prompt-formatter.interface';

export class FunctionalityPromptFormatter implements PromptFormatter {
  private static readonly PROMPT: string = `Based on the following scaffold, generate the complete implementation of the functionality described. The output should be valid code in the appropriate language.

Scaffold:
{SCAFFOLD}

Generate only the functional code without any explanations or additional text.`;

  public constructor(private scaffold: string) {
    // Initialize with the provided scaffold
  }

  public transform(): string {
    return this.PROMPT.replace('{SCAFFOLD}', this.scaffold);
  }
}
