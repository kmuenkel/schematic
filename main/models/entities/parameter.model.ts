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
  private method: Method;
  private declaration: Declaration;

  public getId(): number {
    return this.id;
  }

  public getName(): string | null {
    return this.name;
  }

  public getMethod(): Method {
    return this.method;
  }

  public getDeclaration(): Declaration {
    return this.declaration;
  }

  public getIsOptional(): boolean {
    return this.isOptional;
  }

  public getDefault(): unknown {
    try {
      return JSON.parse(this.default);
    } catch (e) {
      return this.default;
    }
  }

  public getDirection(): Direction {
    return this.direction as Direction;
  }
}
