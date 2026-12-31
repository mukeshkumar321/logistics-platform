import Document, { Html, Head, Main, NextScript } from 'next/document';

export default class CustomDocument extends Document {
  render() {
    return (
      <Html lang={process.env.NEXT_PUBLIC_LOCALE ?? 'en'}>
        <Head>
          {/* Versioned so browsers drop an icon cached for this host:port by another app. */}
          <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=1" />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
