import { Layout } from "@/components/layout";
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import Head from "next/head";
import { NuqsAdapter } from "nuqs/adapters/next/pages";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <meta
          name="description"
          content="Venda seus produtos como afiliado em um único lugar"
        />
        <title>Site.Set</title>
      </Head>
      <NuqsAdapter>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </NuqsAdapter>
    </>
  );
}
