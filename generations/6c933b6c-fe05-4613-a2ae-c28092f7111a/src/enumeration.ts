export enum Enumeration {
  PUBLIC_1 = 'mixed',
  PUBLIC_2 = 'mixed',
  PUBLIC_3 = 'mixed'
}

// Add helper functions to the enumeration
export namespace Enumeration {
  /**
   * Gets all values of the enumeration
   */
  export function values(): string[] {
    return Object.values(Enumeration);
  }

  /**
   * Checks if a value is part of the enumeration
   */
  export function isValid(value: unknown): value is Enumeration {
    return Object.values(Enumeration).includes(value as Enumeration);
  }

  /**
   * Gets all keys of the enumeration
   */
  export function keys(): string[] {
    return Object.keys(Enumeration);
  }

  /**
   * Converts a string value to its corresponding enum member
   */
  export function fromString(value: string): Enumeration | undefined {
    return Enumeration[value as keyof typeof Enumeration];
  }
}