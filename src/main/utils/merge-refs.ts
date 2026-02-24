import React from 'react';

export interface NodeRef<T> {
  current: T | null;
}

export function mergeRefs<T>(internalRef: NodeRef<T>, parentRef?: React.Ref<T>): React.RefCallback<T> {
  return (node) => {
    internalRef.current = node;

    if (typeof parentRef === 'function') {
      parentRef(node);
    } else if (parentRef) {
      (parentRef as React.MutableRefObject<T | null>).current = node;
    }
  };
}

export class Ref<T> implements NodeRef<T> {
  constructor(public current: T | null = null) {}

  merge(parentRef?: React.Ref<T>): React.RefCallback<T> {
    return mergeRefs<T>(this, parentRef);
  }
}
