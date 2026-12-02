import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: `Política de privacidade | ${site.nome}`,
  alternates: { canonical: "/privacidade" },
  robots: { index: false },
};

export default function Privacidade() {
  return (
    <main className="legal">
      <Link href="/" className="link-sublinhado">
        Voltar ao site
      </Link>
      <h1>Política de privacidade</h1>
      <p>
        Este site pertence a {site.nomeCompleto}, de {site.cidade} ({site.uf}). Aqui explicamos quais dados coletamos e
        para que servem, conforme a Lei Geral de Proteção de Dados (Lei 13.709/2018).
      </p>
      <h2>O que coletamos</h2>
      <p>
        Quando você pede um orçamento, registramos o que você preencheu (nome, bairro, ambiente e produto) e a origem da
        visita, como o anúncio ou a página por onde você chegou. A conversa continua no WhatsApp, que tem a própria
        política de privacidade.
      </p>
      <p>
        Usamos cookies de medição e publicidade (Google e Meta) para saber quais anúncios trazem pedidos de orçamento e
        para mostrar nossos anúncios a pessoas com interesse parecido.
      </p>
      <h2>Para que usamos</h2>
      <p>
        Para responder seu pedido de orçamento e para melhorar nossos anúncios. Não vendemos seus dados. Eles são
        tratados pela nossa agência de marketing, a Universo Criativo, somente para essas finalidades.
      </p>
      <h2>Seus direitos</h2>
      <p>
        Você pode pedir a qualquer momento para ver, corrigir ou apagar seus dados pelo WhatsApp {site.whatsappExibicao}.
      </p>
    </main>
  );
}
