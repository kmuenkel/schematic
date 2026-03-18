import api from '../../config/llm-api';
import send from '../adapters/llm-api-adapter';

import { Controller } from './controller';
import { LlmAdapter } from '../adapters/llm-client.adapter';
import { SchematicDtoBuilder } from '../dtos/schematic-dto.builder';
import { BehaviorTransformer } from './transformers/behaviore.transformer';
import { UmlStructureTransformer } from './transformers/uml-structure.transformer';
import { ErdStructureTransformer } from './transformers/erd-structure.transformer';
import { UMLModel } from '../../src/main';
import { IpcMainInvokeEvent } from 'electron';
import populateTemplate from '../adapters/template-reader.ts';
// import { Request } from './requests/request';
// import { Response } from './responses/response';

export class GenerationController extends Controller {
  // public constructor(schematicBuilder: SchematicDtoBuilder) {
  //   super(schematicBuilder);
  // }

  public generate(event: IpcMainInvokeEvent, model: UMLModel) {
    Promise.all([
      populateTemplate('source-root/system-prompt.hbs'),
      populateTemplate('source-root/input.hbs'),
    ]).then(([systemPrompt, input]) => {
      console.log({
        model: api.model,
        system_prompt: systemPrompt,
        input: input,
      });
      send('chat', {
        model: api.model,
        system_prompt: systemPrompt,
        input: input,
      }).then((result) => console.log(result));
    }).catch((reason) => {
      console.log(reason);
    });

    return true;
  }

  // public scaffold(request: Request): Response {
  //   // TODO: Implement this
  //   return {} as Response;
  // }
  //
  // public behavior(request: Request): Response {
  //   // TODO: Implement this
  //   return {} as Response;
  // }
}
