import { Dto } from './dto';

export abstract class SearchableDto implements Dto {
  private uuid: string;

  constructor() {
    this.uuid = this.generateUuid();
  }

  public get(pointer: string): any {
    const keys = pointer.split('.');
    let current: any = this;

    for (const key of keys) {
      if (current && typeof current === 'object' && key in current) {
        current = current[key];
      } else {
        return undefined;
      }
    }

    return current;
  }

  public getUuid(): string {
    return this.uuid;
  }

  public toArray(): any[] {
    const result: any[] = [];
    for (const [key, value] of Object.entries(this)) {
      if (key !== 'uuid') {
        result.push({ key, value });
      }
    }
    return result;
  }

  private generateUuid(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }

  public setUuid(uuid: string): this {
    this.uuid = uuid;
    return this;
  }
}
