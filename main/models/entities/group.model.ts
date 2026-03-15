import { Model } from './model';
import { GroupType } from '../group-type.enum';

export class Group extends Model {
  private id: number;
  private name: string;
  private type: string;
  private parentId: number | null;
  private style: string;
  private parentGroup: Group | null;

  public getId(): number {
    return this.id;
  }

  public getName(): string {
    return this.name;
  }

  public getType(): GroupType {
    return this.type as GroupType;
  }

  public getParent(): Group | null {
    return this.parentGroup;
  }

  public getStyle(): object {
    return JSON.parse(this.style);
  }
}
