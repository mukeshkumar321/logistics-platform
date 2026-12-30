import type { AppProps } from 'next/app';
import { ThemeProvider } from '@product/shared-components';
import '../styles.css';

/** One theme entry point. Brand / font / corner are picked per deployment via env (see .env.example). */
export default function CustomApp({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider
      brand={process.env.NEXT_PUBLIC_THEME_BRAND}
      font={process.env.NEXT_PUBLIC_THEME_FONT}
      corner={process.env.NEXT_PUBLIC_THEME_CORNER}
    >
      <Component {...pageProps} />
    </ThemeProvider>
  );
}
