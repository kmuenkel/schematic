export abstract class Abstract {
  public attribute: string;

  public abstract method(): number;
  
  public concreteMethod(): boolean {
    return true;
  }
}