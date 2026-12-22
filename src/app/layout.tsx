import { Layout } from "@/components/layout";
import "@/styles/globals.css";
import { NuqsAdapter } from "nuqs/adapters/next";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <NuqsAdapter>
          <Layout>{children}</Layout>
        </NuqsAdapter>
      </body>
    </html>
  );
}
