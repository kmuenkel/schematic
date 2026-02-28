import { Model } from './model';
import { GroupType } from '../group-type.enum';

export class Group extends Model {
  private id: number;
  private name: string;
  private parentId: number | null;
  private style: string;

  public getId(): number {
    // TODO: Implement this
    return 0;
  }

  public getName(): string {
    // TODO: Implement this
    return '';
  }

  public getGroupType(): GroupType {
    // TODO: Implement this
    return new GroupType();
  }

  public getParent(): Group | null {
    // TODO: Implement this
    return null;
  }

  public getStyle(): object {
    // TODO: Implement this
    return {};
  }
}
