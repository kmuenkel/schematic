export const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);
export const camelCase = (str: string) => str.replace(/-([a-z])/g, (g) => g[1].toUpperCase());
export const snakeCase = (str: string) => str.replace(/([a-z])([A-Z])/g, '$1_$2').toLowerCase();
export const kebabCase = (str: string) => snakeCase(str).replace(/_/g, '-');
export const pascalCase = (str: string) => capitalize(camelCase(str));
export const titleCase = (str: string) => str.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substring(1).toLowerCase());
export const pluralize = (str: string) => str.endsWith('y') ? `${str.slice(0, -1)}ies` : `${str}s`;
export const singularize = (str: string) => str.endsWith('ies') ? `${str.slice(0, -3)}y` : str.endsWith('s') ? str.slice(0, -1) : str;
export const truncate = (str: string, length: number) => str.length > length ? `${str.slice(0, length - 3)}...` : str;
export const escapeRegExp = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const replaceLast = (str: string, from: string, to: string) => {
  const lastIndex = str.lastIndexOf(from);
  if (lastIndex === -1) return str;

  return str.slice(0, lastIndex) + to + str.slice(lastIndex + from.length);
}
