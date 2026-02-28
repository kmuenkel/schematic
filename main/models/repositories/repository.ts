import { Dto } from '../../dtos/dto.interface';
import { Model } from '../entities/model';

export abstract class Repository {
  public dto: Dto;

  public constructor(dto: Dto) {
    this.dto = dto;
  }

  public save(): boolean {
    // TODO: Implement this
    return false;
  }

  public delete(): boolean {
    // TODO: Implement this
    return false;
  }

  public abstract get(): Dto;

  protected abstract getModel(): Model;

  private getByUuid(): Model | null {
    // TODO: Implement this
    return null;
  }

  private create(): boolean {
    // TODO: Implement this
    return false;
  }

  private update(): boolean {
    // TODO: Implement this
    return false;
  }
}
