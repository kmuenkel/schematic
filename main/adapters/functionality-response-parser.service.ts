import { ResponseParser } from './response-parser.interface';

export class FunctionalityResponseParser implements ResponseParser {
  public constructor(private scaffold: string) {}

  public parse(): string {
    return this.parseCode();
  }

  private parseCode(): string {
    const regex = /```(?:\w+)?\s*([\s\S]*?)```/;
    const match = this.scaffold.match(regex);

    if (match && match[1]) {
      return match[1].trim();
    }

    return '';
  }
}
