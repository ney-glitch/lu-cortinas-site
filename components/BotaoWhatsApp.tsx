"use client";
import { linkWhatsApp, registrarConversao } from "@/lib/tracking";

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
      onClick={() => registrarConversao("whatsapp_click", { local })}
    >
      {children}
    </a>
  );
}
