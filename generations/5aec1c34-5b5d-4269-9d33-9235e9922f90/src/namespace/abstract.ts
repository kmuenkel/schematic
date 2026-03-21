export abstract class Abstract {
  public attribute: Type;

  public constructor(attribute: Type) {
    this.attribute = attribute;
  }

  public abstract method(): mixed;
}