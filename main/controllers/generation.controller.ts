import { UMLModel } from '../../src/main';
import { IpcMainInvokeEvent } from 'electron';
import PromptStack from '../adapters/prompt-stack.service.ts';
import ModelToClassifiersTransformer from './transformers/inbound/modelToClassifiers.transformer.ts';
import { writeFile } from 'fs';
import path from 'path';
import { uuid } from '../../src/main/utils/uuid.ts';
import { Result } from '../adapters/functionality-prompt.service.ts';
import { Variables } from '../adapters/prompt.service.ts';
import { Definition } from '../adapters/scaffold-generation-prompt.service.ts';
import { saveFile } from '../services/file.service';
import { randomUUID } from 'crypto';

export class GenerationController {
  public async generate(_: IpcMainInvokeEvent, model: UMLModel, language: string) {
    const classifiers = new ModelToClassifiersTransformer().transform(model);
    const variables = await new PromptStack().generate({ language, model, classifiers }) as Variables & Result;
    const actionFingerprint = randomUUID();

    variables.functionality.map((code: Definition) => {
      const [filename, ...pathParts] = code.names.file_name.split('/').reverse();
      const directory = pathParts.reverse().join('/');
      const content = code.code;

      saveFile(filename, content, ['../../generations', actionFingerprint, directory]);
    });

    return variables;
  }
}
