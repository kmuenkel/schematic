import { readFile } from 'fs/promises';
import Handlebars from 'handlebars';
import { app } from 'electron';
import path from 'path';
import { PROMPT_TEMPLATES_DIR } from '../constants';

export default async function populateTemplate(filePath: string, variables?: Record<string, string>): Promise<string> {
  const ROOT = app.isPackaged ? process.resourcesPath : __dirname;
  const TEMPLATES_ROOT = path.join(ROOT, PROMPT_TEMPLATES_DIR);

  const definition = await readFile(path.join(TEMPLATES_ROOT, 'definition.partial.hbs'), 'utf8');
  const content = await readFile(path.join(TEMPLATES_ROOT, filePath), 'utf8');

  Handlebars.registerPartial('definition', definition);
  Handlebars.registerHelper('upper', (str: string) => str.toUpperCase());

  const template = Handlebars.compile(content.trim(), { noEscape: true });

  return template(variables);
}
