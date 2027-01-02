import Document, { Html, Head, Main, NextScript } from 'next/document';
import {
  DocumentHeadTags,
  documentGetInitialProps,
  type DocumentHeadTagsProps,
} from '@mui/material-nextjs/v15-pagesRouter';
import type { DocumentContext, DocumentInitialProps } from 'next/document';

export default class CustomDocument extends Document<DocumentHeadTagsProps> {
  static async getInitialProps(
    ctx: DocumentContext,
  ): Promise<DocumentInitialProps & DocumentHeadTagsProps> {
    return documentGetInitialProps(ctx);
  }

  render() {
    return (
      <Html lang={process.env.NEXT_PUBLIC_LOCALE ?? 'en'}>
        <Head>
          <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=1" />
          <DocumentHeadTags {...this.props} />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
