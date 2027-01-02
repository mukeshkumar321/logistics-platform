import { createContext, useContext } from 'react';
import { defaultTokens, type ThemeTokens } from './tokens';

export const TokensContext = createContext<ThemeTokens>(defaultTokens);

/** The design tokens in effect: code defaults merged with `Core.Theme.Configuration`. */
export const useTokens = (): ThemeTokens => useContext(TokensContext);
