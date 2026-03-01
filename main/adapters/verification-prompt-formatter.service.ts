import { PromptFormatter } from './prompt-formatter.interface';

export class VerificationPromptFormatter implements PromptFormatter {
  private static readonly PROMPT: string = `You are an expert code reviewer. Analyze the following code and provide feedback on:

1. Code correctness and logic errors
2. Potential bugs or edge cases
3. Performance issues
4. Security vulnerabilities
5. Best practices adherence
6. Code clarity and maintainability

Code to review:
\`\`\`
{scaffold}
\`\`\`

Provide your analysis in a structured format with clear explanations for each point.`;

  public constructor(private scaffold: string) {
    // Constructor implementation
  }

  public transform(): string {
    return this.PROMPT.replace('{scaffold}', this.scaffold);
  }
}
