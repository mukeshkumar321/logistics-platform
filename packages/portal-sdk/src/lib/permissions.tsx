import { createContext, useContext, useMemo, type ReactNode } from 'react';

const PermissionsContext = createContext<string[]>(['authenticated']);

export const PermissionsProvider = ({
  permissions,
  children,
}: {
  permissions: string[];
  children: ReactNode;
}) => (
  <PermissionsContext.Provider value={permissions}>
    {children}
  </PermissionsContext.Provider>
);

export const usePermissions = () => {
  const granted = useContext(PermissionsContext);
  return useMemo(
    () => ({
      has: (required?: string[]) =>
        !required?.length || required.every((p) => granted.includes(p)),
    }),
    [granted],
  );
};
