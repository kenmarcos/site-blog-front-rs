import { HeartHandshake, PaintbrushVertical, Store } from "lucide-react";
import { PT_Sans_Caption } from "next/font/google";

const ptSansCaption = PT_Sans_Caption({
  subsets: ["latin"],
  weight: "700",
});

export const SupportSection = () => {
  return (
    <section className="pb-8 grid md:py-10 bg-gray-700">
      <div className="flex flex-col items-center gap-12 container">
        <h2
          className={`${ptSansCaption.className} text-balance text-center text-heading-xl text-gray-100`}
        >
          Sua loja de afiliados, simples, do jeito que deveria ser
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="flex flex-col text-left gap-2 rounded-lg p-6 md:p-12 bg-blue-400">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-300 mb-4">
              <PaintbrushVertical className="text-white h-6 w-6" />
            </div>
            <strong className="text-gray-100 text-heading-sm">
              Personalize seu site
            </strong>
            <p className="text-gray-200 text-body-sm">
              Adicione sua logo, favicon, cores no seu catálogo e tenha tudo com
              a sua cara.
            </p>
          </div>

          <div className="flex flex-col text-left gap-2 rounded-lg p-6 md:p-12 bg-cyan-300">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-cyan-200 mb-4">
              <Store className="text-white h-6 w-6" />
            </div>
            <strong className="text-gray-100 text-heading-sm">
              Venda de qualquer loja
            </strong>
            <p className="text-gray-200 text-body-sm">
              Não importa a loja, o site. Set permite que você insira qualquer
              link de afiliado..
            </p>
          </div>

          <div className="flex flex-col text-left gap-2 rounded-lg p-6 md:p-12 bg-blue-400">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-300 mb-4">
              <HeartHandshake className="text-white h-6 w-6" />
            </div>
            <strong className="text-gray-100 text-heading-sm">
              Receba suporte amigável
            </strong>
            <p className="text-gray-200 text-body-sm">
              NOssa equipe estará semper pronta para te atender para ajudar no
              que for preciso.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
