"use client";
import { useEffect, useState } from "react";
import { BotaoWhatsApp } from "./BotaoWhatsApp";

// Barra fixa do celular: só aparece quando o botão principal do topo sai da tela.
export function BarraMobile({ alvo, children }: { alvo: string; children: React.ReactNode }) {
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const el = document.getElementById(alvo);
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisivel(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, [alvo]);
  return (
    <div className="barra-mobile-wrap" data-visivel={visivel}>
      <BotaoWhatsApp local="barra-mobile" className="barra-mobile">
        {children}
      </BotaoWhatsApp>
    </div>
  );
}
