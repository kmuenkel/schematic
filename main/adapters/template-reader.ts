import { readFile } from 'fs/promises';
import Handlebars from 'handlebars';
import path from 'path';
import { PROMPT_TEMPLATES_DIR, PROJECT_ROOT } from '../constants';

export default async function populateTemplate(filePath: string, variables?: Record<string, any>): Promise<string> {
  const TEMPLATES_ROOT = path.join(PROJECT_ROOT(), PROMPT_TEMPLATES_DIR);

  const definition = await readFile(path.join(TEMPLATES_ROOT, 'definition.partial.hbs'), 'utf8');
  const content = await readFile(path.join(TEMPLATES_ROOT, filePath), 'utf8');

  Handlebars.registerPartial('definition', definition);
  Handlebars.registerHelper('upper', (str: string) => str.toUpperCase());

  const template = Handlebars.compile(content.trim(), { noEscape: true });

  return template(variables);
}
