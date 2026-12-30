import { Head, Html, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="uz" className="h-full antialiased">
      <Head>
        <link rel="icon" type="image/svg+xml" href="/uzko-icon.svg" />
      </Head>
      <body className="min-h-full">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
