import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta name="description" content="Evidence Hub - Document and share evidence" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <body className="bg-dark">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
