import { UMLModel } from '../../src/main';
import { IpcMainInvokeEvent } from 'electron';
import PromptStack from '../adapters/prompt-stack.service.ts';
import ModelToClassifiersTransformer from './transformers/inbound/modelToClassifiers.transformer.ts';

export class GenerationController {
  public async generate(_: IpcMainInvokeEvent, model: UMLModel, language: string) {
    const classifiers = new ModelToClassifiersTransformer().transform(model);

    return new PromptStack().generate({ language, model, classifiers });
  }
}
