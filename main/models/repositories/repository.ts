import { Dto } from '../../dtos/dto.interface';
import { Model } from '../entities/model';

export abstract class Repository {
  protected constructor(public dto: Dto) {}

  public save(): boolean {
    const existingModel = this.getByUuid();

    if (existingModel) {
      return this.update();
    }

    return this.create();
  }

  public delete(): boolean {
    const model = this.getByUuid();

    if (!model) {
      return false;
    }

    // In a real implementation, this would typically involve
    // database operations to remove the record
    return true;
  }

  public abstract get(): Dto;

  protected abstract getModel(): Model;

  private getByUuid(): Model | null {
    // In a real implementation, this would query the database
    // using the UUID from the DTO and return the corresponding model
    return null;
  }

  private create(): boolean {
    const model = this.getModel();

    // In a real implementation, this would involve
    // database operations to insert the new record
    return true;
  }

  private update(): boolean {
    const model = this.getByUuid();

    if (!model) {
      return false;
    }

    // In a real implementation, this would involve
    // database operations to update the existing record
    return true;
  }
}
