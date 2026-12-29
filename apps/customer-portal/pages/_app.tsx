import type { AppProps } from 'next/app';
import '../styles.css';

// TODO: wrap with PortalApp + ThemeProvider once available.
export default function CustomApp({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}
