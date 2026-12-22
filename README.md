# Site Blog

Projeto de estudo em **Next.js 15** que implementa uma landing page e um blog com posts em Markdown. O mesmo projeto foi construído com **Pages Router** e com **App Router**, cada um em sua própria branch, para reforçar o aprendizado e deixar claras as diferenças entre eles.

## Funcionalidades

- Landing page com seções (hero, features, depoimento e call to action)
- Listagem de posts do blog, ordenados do mais recente para o mais antigo
- Busca de posts por título, com o termo guardado na URL (`?q=`) e debounce de 300 ms
- Página de cada post com conteúdo em Markdown (GFM) e botões de compartilhamento
- Link ativo no cabeçalho, inclusive em rotas aninhadas

## Stack

- [Next.js 15](https://nextjs.org) + [React 19](https://react.dev) + TypeScript
- [Tailwind CSS 3](https://tailwindcss.com) + [shadcn/ui](https://ui.shadcn.com) (Radix UI) + [lucide-react](https://lucide.dev)
- [Contentlayer](https://contentlayer.dev) para transformar os arquivos `.md` de `posts/` em dados tipados
- [react-markdown](https://github.com/remarkjs/react-markdown) + `remark-gfm` para renderizar o conteúdo
- [nuqs](https://nuqs.dev) para sincronizar o estado da busca com a URL
- pnpm como gerenciador de pacotes

## Como rodar

```bash
pnpm install
pnpm dev
```

Acesse [http://localhost:3000](http://localhost:3000).

| Comando      | Descrição                   |
| ------------ | --------------------------- |
| `pnpm dev`   | Servidor de desenvolvimento |
| `pnpm build` | Build de produção           |
| `pnpm start` | Serve o build de produção   |
| `pnpm lint`  | Executa o ESLint            |

## Branches

| Branch         | Roteamento                 | Observação                          |
| -------------- | -------------------------- | ----------------------------------- |
| `main`         | App Router (`src/app`)     | Versão atual, resultado da migração |
| `app-router`   | App Router (`src/app`)     | Versão com App Router               |
| `pages-router` | Pages Router (`src/pages`) | Versão original, antes da migração  |

## Estrutura do projeto

```
posts/                  # Posts em Markdown (front matter: title, description, date, image, author)
public/assets/          # Imagens dos posts e avatares
src/
├── app/                # (App Router) layout.tsx, page.tsx, blog/page.tsx, blog/[slug]/page.tsx
├── pages/              # (Pages Router) _app.tsx, _document.tsx, index.tsx, blog/...
├── components/         # Componentes compartilhados (layout, logo, markdown, search-input, ui)
├── hooks/              # use-clipboard, use-share
├── templates/          # Templates de página (landing-page, blog, blog/post)
├── lib/                # Utilitários
└── styles/             # CSS global
contentlayer.config.ts  # Schema dos posts
```

As páginas (`app/` ou `pages/`) ficam finas: buscam os dados e delegam a renderização para os componentes de `templates/`, que são compartilhados entre as duas branches.

## Pages Router vs App Router

Comparação baseada no que foi implementado neste projeto.

### Resumo

| Tema                | Pages Router (`pages-router`)                            | App Router (`app-router` / `main`)                               |
| ------------------- | -------------------------------------------------------- | ---------------------------------------------------------------- |
| Diretório de rotas  | `src/pages`                                              | `src/app`                                                        |
| Arquivo de uma rota | O próprio arquivo (`pages/blog/index.tsx`)               | Pasta com `page.tsx` (`app/blog/page.tsx`)                       |
| Layout global       | `_app.tsx` + `_document.tsx`                             | `layout.tsx` (com `<html>` e `<body>`)                           |
| Componentes         | Client Components (hidratados no navegador)              | Server Components por padrão; `"use client"` para interatividade |
| Busca de dados      | `getStaticProps`, `getStaticPaths`, `getServerSideProps` | `async` direto no componente, `generateStaticParams`             |
| Parâmetros de rota  | `context.params` em `getStaticProps`                     | Prop `params` (uma `Promise` no Next 15, usar `await`)           |
| Rota não encontrada | `return { notFound: true }`                              | `notFound()` de `next/navigation`                                |
| Rotas dinâmicas     | `pages/blog/[slug]/index.tsx`                            | `app/blog/[slug]/page.tsx`                                       |
| Rota atual          | `useRouter()` de `next/router`                           | `usePathname()` / `useSearchParams()` de `next/navigation`       |
| API                 | `pages/api/*` (ex.: `hello.ts`)                          | Route Handlers (`app/**/route.ts`)                               |
| Adapter do `nuqs`   | `nuqs/adapters/next/pages`                               | `nuqs/adapters/next`                                             |

### Diferenças vistas no código

**1. Layout global**

No Pages Router, o `_app.tsx` envolve todas as páginas e recebe `Component` e `pageProps`. O HTML base (`lang`, `body`) é configurado separadamente em `_document.tsx`:

```tsx
// src/pages/_app.tsx
export default function App({ Component, pageProps }: AppProps) {
  return (
    <NuqsAdapter>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </NuqsAdapter>
  );
}
```

No App Router, um único `layout.tsx` cobre os dois casos e recebe `children`:

```tsx
// src/app/layout.tsx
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
```

**2. Busca de dados na listagem do blog**

Pages Router: os dados vêm de `getStaticProps` e chegam ao componente via props.

```tsx
// src/pages/blog/index.tsx
const BlogPage = ({ posts }: { posts: Post[] }) => (
  <BlogPageTemplate posts={posts} />
);
export default BlogPage;

export const getStaticProps = () => {
  const sortedPosts = allPosts.sort(/* mais recente primeiro */);
  return { props: { posts: sortedPosts } };
};
```

App Router: o próprio componente (Server Component) acessa os dados, sem função especial.

```tsx
// src/app/blog/page.tsx
export default function BlogPage() {
  const sortedPosts = allPosts.sort(/* mais recente primeiro */);
  return <BlogPageTemplate posts={sortedPosts} />;
}
```

**3. Página dinâmica do post (`[slug]`)**

| Aspecto              | Pages Router                                                 | App Router                                        |
| -------------------- | ------------------------------------------------------------ | ------------------------------------------------- |
| Caminhos pré-gerados | `getStaticPaths`: gera só os 5 posts mais recentes           | `generateStaticParams`: gera todos os posts       |
| Slug fora da lista   | `fallback: "blocking"`: gera a página na primeira requisição | `dynamicParams = true`: comportamento equivalente |
| Obter o post         | `getStaticProps` com `context.params`                        | `const { slug } = await params` dentro da página  |
| Post inexistente     | `return { notFound: true }`                                  | `notFound()`                                      |

**4. Client Components e `"use client"`**

No Pages Router, todo componente roda no cliente (após o render no servidor), então hooks como `useSearchParams` funcionam sem marcação extra.

No App Router, componentes são Server Components por padrão. Quem usa hooks ou eventos precisa da diretiva `"use client"` no topo. Foi o que mudou nesta migração:

- `active-link.tsx` e `blog-page-template.tsx` ganharam `"use client"`
- `ActiveLink` trocou `useRouter().pathname` (`next/router`) por `usePathname()` (`next/navigation`)

> Os componentes `ActiveLink` e `BlogPageTemplate` são os únicos que mudam entre as branches fora de `src/app` / `src/pages`. Os demais foram reaproveitados sem alteração.

**5. Configuração**

O `tsconfig.json` também difere entre as branches, por causa do plugin do Next para o App Router.

### Quando usar cada um

- **App Router**: recomendado para projetos novos. Oferece Server Components, layouts aninhados, streaming, Suspense e menos JavaScript enviado ao cliente.
- **Pages Router**: continua suportado e estável, útil para entender projetos existentes. Modelo mais simples: tudo é cliente, e os dados vêm por funções dedicadas.

As duas abordagens podem coexistir no mesmo projeto durante uma migração gradual.

## Referências

- [Next.js: App Router](https://nextjs.org/docs/app)
- [Next.js: Pages Router](https://nextjs.org/docs/pages)
- [Guia de migração: Pages para App Router](https://nextjs.org/docs/app/guides/migrating/app-router-migration)
- [Contentlayer](https://contentlayer.dev)
- [nuqs](https://nuqs.dev)
