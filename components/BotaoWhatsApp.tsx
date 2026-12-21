"use client";
import { site } from "@/site.config";
import { codigoWhatsApp, linkWhatsApp, mensagemComCodigo, registrarConversao } from "@/lib/tracking";

type Props = {
  children: React.ReactNode;
  className?: string;
  local: string; // onde o botão está (hero, barra, rodapé): vira parâmetro do evento
  mensagem?: string;
};

export function BotaoWhatsApp({ children, className, local, mensagem }: Props) {
  return (
    <a
      href={linkWhatsApp(mensagem)}
      target="_blank"
      rel="noopener"
      className={className}
      onClick={(e) => {
        // Cada clique ganha um código na mensagem; o href é trocado antes de o navegador abrir o WhatsApp.
        const codigo = codigoWhatsApp();
        e.currentTarget.href = linkWhatsApp(mensagemComCodigo(mensagem ?? site.mensagemPadrao, codigo));
        registrarConversao("whatsapp_click", { local, codigo, numero: site.whatsapp });
      }}
    >
      {children}
    </a>
  );
}
