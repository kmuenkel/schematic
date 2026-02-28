import { ResponseParser } from './response-parser.interface';
import { ClassifierResponseDto } from './dtos/classifier-response.dto';

export class ScaffoldResponseParser implements ResponseParser {
  public constructor(private scaffold: string) {
    // TODO: Implement this
  }

  public parse(): ClassifierResponseDto {
    // TODO: Implement this
    return null;
  }

  private parseNameMap(): object {
    // TODO: Implement this
    return null;
  }

  private parseCode(): string {
    // TODO: Implement this
    return '';
  }
}
