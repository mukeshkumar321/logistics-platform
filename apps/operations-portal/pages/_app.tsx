import type { AppProps } from 'next/app';
import { ThemeProvider } from '@product/shared-components';
import '../styles.css';

// Design tokens come from `Core.Theme.Configuration` (config-product); the code defaults apply when it is absent.
export default function CustomApp({ Component, pageProps }: AppProps) {
  const tokens =
    pageProps.portalConfig?.configurations?.['Core.Theme.Configuration'];
  return (
    <ThemeProvider tokens={tokens}>
      <Component {...pageProps} />
    </ThemeProvider>
  );
}
