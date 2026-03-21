export enum Enumeration {
  VALUE1,
  VALUE2,
  VALUE3
}IC_3
}

export namespace Enumeration {
  export function values(): Enumeration[] {
    return Object.values(Enumeration).filter(value => typeof value === 'number') as Enumeration[];
  }

  export function keys(): string[] {
    return Object.keys(Enumeration).filter(key => isNaN(Number(key)));
  }

  export function fromValue(value: number): Enumeration | undefined {
    return Enumeration[value];
  }

  export function toString(enumValue: Enumeration): string {
    return Enumeration[enumValue];
  }
}