import { Controller } from './controller';
import { SchematicDtoBuilder } from '../schematic/dtos/schematic-dto.builder';
// import { ModelRepository } from '../models/repositories/model-repository.abstract';
import { UmlStructureTransformer } from './transformers/uml-structure.transformer';
import { ErdStructureTransformer } from './transformers/erd-structure.transformer';
import { Request } from './requests/request';
import { Response } from './responses/response';

export class SchematicController extends Controller {
  public constructor(schematicBuilder: SchematicDtoBuilder) {
    super(schematicBuilder);
  }

  public save(request: Request): Response {
    // TODO: Implement this
    return {} as Response;
  }

  public delete(request: Request): Response {
    // TODO: Implement this
    return {} as Response;
  }

  public get(request: Request): Response {
    // TODO: Implement this
    return {} as Response;
  }
}
