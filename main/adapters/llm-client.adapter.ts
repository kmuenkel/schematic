import { SearchableDto } from '../dtos/searchable.dto';
import { PromptFormatter } from './prompt-formatter.interface';
import { ClassifierResponseDto } from './dtos/classifier-response.dto';
import Collection from '../helpers/Collection';
import send from './api-adapter';

export class LlmAdapter {
  public scaffoldPromptFormatter: PromptFormatter;
  public verificationPromptFormatter: PromptFormatter;
  public functionalityPromptFormatter?: PromptFormatter;

  public constructor(schematic: SearchableDto, language: string, ) {
    this.scaffoldPromptFormatter = this.initializePromptFormatter(schematic, language, 'scaffold');
    this.verificationPromptFormatter = this.initializePromptFormatter(schematic, language, 'verification');

  }

  public async transmit(structure: Record<string, any>): Collection<ClassifierResponseDto> {

    const payload = this.makePayload(structure);
    const response = await send('chat', payload);

    // Parse the response into ClassifierResponseDto objects
    return new Collection<ClassifierResponseDto>([
      new ClassifierResponseDto({
        nameMap: {},
        language: 'typescript',
        code: this.parseResponse(response),
      }),
    ]);
  }

  private makePayload(prompt: string): string {
    // Format the prompt with additional context or metadata
    const basePrompt = `Prompt: ${prompt}`;

    // Add any necessary preprocessing or formatting logic here
    return basePrompt;
  }

  private parseResponse(response: string): string {
    // Extract and format code from response
    // In a real implementation, this would involve parsing structured responses

    // For now, we'll just return the raw response as-is to maintain structure
    return response;
  }

  private initializePromptFormatter(
    schematic: SearchableDto,
    language: string,
    type: 'scaffold' | 'verification',
  ): PromptFormatter {
    // This is a placeholder implementation that would be replaced with actual formatters
    // based on the specific prompt formatter class for each type and language

    // In practice, this might involve:
    // - Checking if there's a specific formatter for the given language/type combination
    // - Returning an appropriate formatter instance (e.g., ScaffoldUmlPromptFormatter)

    return {
      transform: () => '',
    };
  }
}
