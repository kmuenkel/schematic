export const scopeSymbolMap = {
  '+': 'public',
  '#': 'protected',
  '-': 'private'
};
export type AccessibilitySymbol = keyof typeof scopeSymbolMap;
export type Accessibility = typeof scopeSymbolMap[AccessibilitySymbol];

export type Member = {
  accessibility: Accessibility;
  name: string;
  type: string;
  attributes: string[];
};
