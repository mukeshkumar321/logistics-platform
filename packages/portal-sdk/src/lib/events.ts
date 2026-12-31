import { useEffect } from 'react';

type Handler = (payload: unknown) => void;
const handlers = new Map<string, Set<Handler>>();

export const publish = (name: string, payload?: unknown): void => {
  handlers.get(name)?.forEach((handler) => handler(payload));
};

export const subscribe = (name: string, handler: Handler): (() => void) => {
  const set = handlers.get(name) ?? new Set<Handler>();
  set.add(handler);
  handlers.set(name, set);
  return () => set.delete(handler);
};

export const useEvent = (name: string, handler: Handler): void => {
  useEffect(() => subscribe(name, handler), [name, handler]);
};
