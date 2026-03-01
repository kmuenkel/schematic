import { Model } from './model';
import { GroupType } from '../group-type.enum';

export class Group extends Model {
  private id: number;
  private name: string;
  private parentId: number | null;
  private style: string;
  private parentGroup: Group | null;

  public getId(): number {
    return this.id;
  }

  public getName(): string {
    return this.name;
  }

  public getGroupType(): GroupType {
    // Assuming the name property corresponds to the group type
    return this.name as GroupType;
  }

  public getParent(): Group | null {
    return this.parentGroup;
  }

  public getStyle(): object {
    return JSON.parse(this.style);
  }
}
