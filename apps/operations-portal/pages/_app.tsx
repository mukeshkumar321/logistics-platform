import type { AppProps } from 'next/app';
import { AppCacheProvider } from '@mui/material-nextjs/v15-pagesRouter';
import { ThemeProvider } from '@product/shared-components';
import '../styles.css';

// Design tokens come from `Core.Theme.Configuration` (config-product); the code defaults apply when it is absent.
export default function CustomApp(props: AppProps) {
  const { Component, pageProps } = props;
  const tokens =
    pageProps.portalConfig?.configurations?.['Core.Theme.Configuration'];
  return (
    <AppCacheProvider {...props}>
      <ThemeProvider tokens={tokens}>
        <Component {...pageProps} />
      </ThemeProvider>
    </AppCacheProvider>
  );
}
