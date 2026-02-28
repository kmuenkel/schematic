import { Model } from './model';
import { Method } from './method.model';
import { Declaration } from './declaration.model';
import { Direction } from '../direction.enum';

export class Parameter extends Model {
  private id: number;
  private name: string | null;
  private methodId: number;
  private isOptional: boolean;
  private default: string;
  private order: number;
  private direction: string;
  private declarationId: number;

  public getId(): number {
    // TODO: Implement this
    return 0;
  }

  public getName(): string | null {
    // TODO: Implement this
    return null;
  }

  public getMethod(): Method {
    // TODO: Implement this
    return new Method();
  }

  public getDeclaration(): Declaration {
    // TODO: Implement this
    return new Declaration();
  }

  public getIsOptional(): boolean {
    // TODO: Implement this
    return false;
  }

  public getDefault(): unknown {
    // TODO: Implement this
    return null;
  }

  public getDirection(): Direction {
    // TODO: Implement this
    return new Direction();
  }
}
