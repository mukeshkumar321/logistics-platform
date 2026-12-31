import { createContext, useContext } from 'react';

const SidebarStateContext = createContext({ collapsed: false });

export const SidebarStateProvider = SidebarStateContext.Provider;

export const useSidebarCollapsed = (): boolean =>
  useContext(SidebarStateContext).collapsed;
