import { Layout } from "@/components/layout";
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { NuqsAdapter } from "nuqs/adapters/next/pages";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <NuqsAdapter>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </NuqsAdapter>
  );
}
