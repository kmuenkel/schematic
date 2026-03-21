import { readFile } from 'fs/promises';
import Handlebars from 'handlebars';
import path from 'path';
import { PROMPT_TEMPLATES_DIR, PROJECT_ROOT } from '../constants';

export default async function populateTemplate(filePath: string, variables?: Record<string, any>): Promise<string> {
  const TEMPLATES_ROOT = path.join(PROJECT_ROOT(__dirname), PROMPT_TEMPLATES_DIR);

  const definition = await readFile(path.join(TEMPLATES_ROOT, 'definition.partial.hbs'), 'utf8');
  const content = await readFile(path.join(TEMPLATES_ROOT, filePath), 'utf8');

  Handlebars.registerPartial('definition', definition);
  Handlebars.registerHelper('upper', (str: string) => str.toUpperCase());
  Handlebars.registerHelper('json', (json: Record<string, any>) => JSON.stringify(json, null, 2));
  Handlebars.registerHelper('notEmpty', (set: any[] | Record<any, any>) => (Array.isArray(set) ? set : Object.keys(set)).length > 0);

  const template = Handlebars.compile(content.trim(), { noEscape: true });

  return template(variables);
}
