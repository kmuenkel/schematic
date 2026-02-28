import { Controller } from './controller';
import { LlmAdapter } from '../adapters/llm-client.adapter';
import { SchematicDtoBuilder } from '../dtos/schematic-dto.builder';
import { BehaviorTransformer } from './transformers/behavior-transformer.abstract';
import { UmlStructureTransformer } from './transformers/uml-structure.transformer';
import { ErdStructureTransformer } from './transformers/erd-structure.transformer';
import { Request } from './requests/request';
import { Response } from './responses/response';

export class GenerationController extends Controller {
  public constructor(schematicBuilder: SchematicDtoBuilder) {
    super(schematicBuilder);
  }

  public scaffold(request: Request): Response {
    // TODO: Implement this
    return {} as Response;
  }

  public behavior(request: Request): Response {
    // TODO: Implement this
    return {} as Response;
  }
}
