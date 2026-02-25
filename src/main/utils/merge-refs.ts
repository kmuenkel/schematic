import { RefObject, Ref as ReactRef, MutableRefObject, RefCallback } from 'react';

export type NodeRef<T> = { -readonly [K in Extract<keyof RefObject<T>, 'current'>]: RefObject<T>[K] };

export function mergeRefs<T>(internalRef: NodeRef<T>, parentRef?: ReactRef<T>): RefCallback<T> {
  return (node) => {
    internalRef.current = node;

    if (typeof parentRef === 'function') {
      parentRef(node);
    } else if (parentRef) {
      (parentRef as MutableRefObject<T | null>).current = node;
    }
  };
}

export class Ref<T> implements NodeRef<T> {
  constructor(public current: T | null = null) {}

  merge(parentRef?: ReactRef<T>): RefCallback<T> {
    return mergeRefs<T>(this, parentRef);
  }
}
