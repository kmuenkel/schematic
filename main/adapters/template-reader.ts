import { readFile } from 'fs/promises';
import Handlebars from 'handlebars';

export default async function populateTemplate(filePath: string, variables: Record<string, string>): Promise<string> {
  Handlebars.registerHelper('upper', (str: string) => str.toUpperCase());

  const definition = await readFile(__dirname + '/prompt-templates/definition.partial.ts', 'utf8');
  Handlebars.registerPartial('definition', definition);

  const content = await readFile(__dirname + '/prompt-templates/' + filePath, 'utf8');
  const template = Handlebars.compile(content.trim(), { noEscape: true });

  return template(variables);
}
