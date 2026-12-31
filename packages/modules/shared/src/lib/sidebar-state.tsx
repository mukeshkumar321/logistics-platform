import { createContext, useContext } from 'react';

type SidebarState = {
  collapsed: boolean;
  mobilePart?: 'header' | 'items';
  close?: () => void;
};

const SidebarStateContext = createContext<SidebarState>({ collapsed: false });

export const SidebarStateProvider = SidebarStateContext.Provider;

export const useSidebarState = (): SidebarState =>
  useContext(SidebarStateContext);

export const useSidebarCollapsed = (): boolean => useSidebarState().collapsed;
