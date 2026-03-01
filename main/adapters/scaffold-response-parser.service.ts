import { ResponseParser } from './response-parser.interface';
import { ClassifierResponseDto } from './dtos/classifier-response.dto';

export class ScaffoldResponseParser implements ResponseParser {
  public constructor(private scaffold: string) {}

  public parse(): ClassifierResponseDto {
    const nameMap = this.parseNameMap();
    const code = this.parseCode();

    return new ClassifierResponseDto(
      nameMap,
      'typescript',
      code,
    );
  }

  private parseNameMap(): object {
    // Extract name map from scaffold using regex pattern matching
    const nameMapMatch = this.scaffold.match(/nameMap:\s*(\{[^}]+\})/);

    if (!nameMapMatch || nameMapMatch.length < 2) {
      return {};
    }

    try {
      return JSON.parse(nameMapMatch[1]);
    } catch (error) {
      return {};
    }
  }

  private parseCode(): string {
    // Extract code block from scaffold using regex pattern matching
    const codeMatch = this.scaffold.match(/```typescript\s*([\s\S]*?)\s*```/);

    if (!codeMatch || codeMatch.length < 2) {
      return '';
    }

    return codeMatch[1].trim();
  }
}
