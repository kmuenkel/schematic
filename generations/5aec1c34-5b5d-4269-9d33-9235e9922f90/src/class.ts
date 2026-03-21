import { Enumeration } from './enumeration';

export class Class {
  public attribute?: Enumeration;

  public method(): Enumeration {
    return this.attribute!;
  }
}