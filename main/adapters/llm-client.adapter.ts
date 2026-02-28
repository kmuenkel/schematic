import { SearchableDto } from '../dtos/searchable.dto';
import Collection from 'collections';
import { PromptFormatter } from './prompt-formatter.interface';
import { ClassifierResponseDto } from './dtos/classifier-response.dto';

export class LlmAdapter {
  public scaffoldPromptFormatter: PromptFormatter;
  public verificationPromptFormatter: PromptFormatter;
  public functionalityPromptFormatter?: PromptFormatter;

  public constructor(schematic: SearchableDto, language: string) {
    // TODO: Implement this
  }

  public transmit(prompt: string): Collection<ClassifierResponseDto> {
    // TODO: Implement this
    return new Collection<ClassifierResponseDto>();
  }

  private makePayload(prompt: string): string {
    // TODO: Implement this
    return '';
  }

  private parseResponse(response: string): string {
    // TODO: Implement this
    return '';
  }
}
