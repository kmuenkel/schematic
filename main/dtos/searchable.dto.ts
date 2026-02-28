import { Dto } from './dto';

export abstract class SearchableDto implements Dto {
  private uuid: string;

  public get(pointer: string): any {
    // TODO: Implement this
    return null;
  }

  public getUuid(): string {
    // TODO: Implement this
    return '';
  }

  public toArray(): any[] {
    // TODO: Implement this
    return [];
  }
}
