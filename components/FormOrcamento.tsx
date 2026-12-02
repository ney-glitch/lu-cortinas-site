"use client";
import { useState } from "react";
import { linkWhatsApp, registrarConversao } from "@/lib/tracking";

const AMBIENTES = ["Sala", "Quarto", "Escritório", "Cozinha", "Varanda", "Mais de um ambiente"];
const PRODUTOS = ["Cortina", "Persiana", "Cortina e persiana", "Ainda não sei"];

export function FormOrcamento() {
  const [enviado, setEnviado] = useState(false);

  function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const nome = String(d.get("nome") || "").trim();
    const bairro = String(d.get("bairro") || "").trim();
    const ambiente = String(d.get("ambiente") || "");
    const produto = String(d.get("produto") || "");
    const obs = String(d.get("obs") || "").trim();

    const msg = [
      `Olá, Lu! Sou ${nome} e vim pelo site.`,
      `Gostaria de um orçamento de ${produto.toLowerCase()} para ${ambiente.toLowerCase()}.`,
      bairro && `Bairro: ${bairro}.`,
      obs && `Detalhes: ${obs}`,
    ]
      .filter(Boolean)
      .join("\n");

    registrarConversao("form_submit", { nome, bairro, ambiente, produto });
    const aberta = window.open(linkWhatsApp(msg), "_blank", "noopener");
    if (!aberta) window.location.href = linkWhatsApp(msg);
    setEnviado(true);
  }

  return (
    <form className="form" onSubmit={enviar}>
      <label>
        Seu nome
        <input name="nome" required autoComplete="name" maxLength={80} />
      </label>
      <label>
        Bairro
        <input name="bairro" autoComplete="address-level3" maxLength={60} placeholder="Opcional" />
      </label>
      <label>
        Ambiente
        <select name="ambiente" required defaultValue="">
          <option value="" disabled>
            Escolha
          </option>
          {AMBIENTES.map((a) => (
            <option key={a}>{a}</option>
          ))}
        </select>
      </label>
      <fieldset>
        <legend>O que você procura</legend>
        <div className="chips">
          {PRODUTOS.map((p, i) => (
            <label key={p} className="chip">
              <input type="radio" name="produto" value={p} required defaultChecked={i === 0} />
              <span>{p}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="full">
        Algum detalhe?
        <textarea name="obs" rows={3} maxLength={400} placeholder="Ex.: janela grande na sala, quero escurecer o quarto do bebê" />
      </label>
      <button type="submit" className="botao botao-claro full">
        Enviar pelo WhatsApp
      </button>
      <p className="form-nota full" aria-live="polite">
        {enviado
          ? "Abrimos o WhatsApp com a sua mensagem pronta. É só tocar em enviar."
          : "Ao enviar, o WhatsApp abre com a sua mensagem pronta para a Lu."}
      </p>
    </form>
  );
}
