import Image from "next/image";
import Link from "next/link";
import { site, fotos, galeria, efeitosDeLuz, processo, perguntas } from "@/site.config";
import { BotaoWhatsApp } from "@/components/BotaoWhatsApp";
import { FormOrcamento } from "@/components/FormOrcamento";
import { BarraMobile } from "@/components/BarraMobile";

const PREGAS = 9; // faixas da cortina que abre sobre a foto do hero

export default function Home() {
  return (
    <>
      <header className="topo">
        <Link href="/" className="marca" aria-label={`${site.nome}, início`}>
          <Image src="/mono-grafite.png" alt="" width={56} height={47} priority />
          <span>
            Lu Ateliê
            <small>Cortinas e persianas</small>
          </span>
        </Link>
        <BotaoWhatsApp local="topo" className="topo-cta">
          Pedir orçamento
        </BotaoWhatsApp>
      </header>

      <main>
        <section className="hero">
          <div className="hero-texto">
            <h1>Cortinas e persianas sob medida em {site.cidade}</h1>
            <p className="hero-sub">
              Projeto, tecido, confecção e instalação com olhar de designer de interiores. Você conta como é o ambiente e
              a Lu indica o caimento e o tecido certos para a luz que você quer.
            </p>
            <div className="hero-acoes" id="hero-acoes">
              <BotaoWhatsApp local="hero" className="botao">
                Pedir orçamento pelo WhatsApp
              </BotaoWhatsApp>
              <a href="#projetos" className="link-sublinhado">
                Ver projetos instalados
              </a>
            </div>
          </div>
          <figure className="hero-foto">
            <Image src={fotos.hero.src} alt={fotos.hero.alt} fill priority sizes="(max-width: 860px) 100vw, 55vw" />
            <div className="cortina" aria-hidden="true">
              {Array.from({ length: PREGAS }, (_, i) => (
                <span key={i} style={{ "--lado": i < (PREGAS - 1) / 2 ? -1 : 1, "--dist": Math.abs(i - (PREGAS - 1) / 2) } as React.CSSProperties} />
              ))}
            </div>
          </figure>
        </section>

        <section className="luz" aria-labelledby="luz-titulo">
          <div className="secao-cabeca">
            <h2 id="luz-titulo">Comece pela luz que você quer</h2>
            <p>Do mais claro ao mais escuro: cada tecido resolve um tipo de ambiente.</p>
          </div>
          <div className="escala" aria-hidden="true" />
          <ol className="luz-lista">
            {efeitosDeLuz.map((e) => (
              <li key={e.titulo}>
                <div className="luz-midia">
                  {e.foto ? (
                    <Image src={fotos[e.foto].src} alt={fotos[e.foto].alt} fill sizes="(max-width: 860px) 50vw, 25vw" />
                  ) : (
                    <div className="persiana" role="img" aria-label="Ilustração de persiana com lâminas horizontais" />
                  )}
                </div>
                <h3>{e.titulo}</h3>
                <p className="luz-produto">{e.produto}</p>
                <p>{e.texto}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="teto">
          <div className="teto-fotos">
            <div className="teto-alta">
              <Image src={fotos.tetoChao1.src} alt={fotos.tetoChao1.alt} fill sizes="(max-width: 860px) 60vw, 30vw" />
            </div>
            <div className="teto-larga">
              <Image src={fotos.tetoChao2.src} alt={fotos.tetoChao2.alt} fill sizes="(max-width: 860px) 80vw, 35vw" />
            </div>
          </div>
          <div className="teto-texto">
            <h2>Do teto ao chão, de parede a parede</h2>
            <p>
              Pé-direito duplo, paredes inteiras e cortina embutida na sanca com iluminação. Projetos grandes pedem
              medição precisa e um caimento contínuo, sem emendas aparentes.
            </p>
            <BotaoWhatsApp local="teto" className="link-sublinhado" mensagem="Olá, Lu! Vim pelo site. Tenho um ambiente com pé-direito alto e gostaria de um orçamento.">
              Falar sobre o meu ambiente
            </BotaoWhatsApp>
          </div>
        </section>

        <section className="processo" aria-labelledby="processo-titulo">
          <h2 id="processo-titulo">Como funciona</h2>
          <ol>
            {processo.map((p, i) => (
              <li key={p.titulo}>
                <span className="passo">{i + 1}</span>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="galeria" id="projetos" aria-labelledby="galeria-titulo">
          <div className="secao-cabeca">
            <h2 id="galeria-titulo">Projetos instalados</h2>
            <p>
              Mais no Instagram:{" "}
              <a href={site.instagram} target="_blank" rel="noopener" className="link-sublinhado">
                {site.instagramHandle}
              </a>
            </p>
          </div>
          <div className="mosaico">
            {galeria.map((f) => (
              <figure key={f.src}>
                <Image src={f.src} alt={f.alt} width={f.w} height={f.h} sizes="(max-width: 600px) 50vw, (max-width: 1100px) 33vw, 380px" />
              </figure>
            ))}
          </div>
        </section>

        <section className="orcamento" id="orcamento" aria-labelledby="orcamento-titulo">
          <div className="orcamento-texto">
            <h2 id="orcamento-titulo">Peça seu orçamento</h2>
            <p>Conte o básico do ambiente. O WhatsApp abre com tudo escrito, você só confere e envia.</p>
            <p className="orcamento-direto">
              Prefere mandar direto?{" "}
              <BotaoWhatsApp local="orcamento" className="link-sublinhado">
                {site.whatsappExibicao}
              </BotaoWhatsApp>
            </p>
          </div>
          <FormOrcamento />
        </section>

        <section className="duvidas" aria-labelledby="duvidas-titulo">
          <h2 id="duvidas-titulo">Dúvidas frequentes</h2>
          {perguntas.map((q) => (
            <details key={q.p}>
              <summary>{q.p}</summary>
              <p>{q.r}</p>
            </details>
          ))}
        </section>
      </main>

      <footer className="rodape">
        <Image src="/logo-grafite.png" alt={site.nomeCompleto} width={150} height={140} />
        <div>
          <p>
            {site.cidade}, {site.uf}
          </p>
          <p>
            <BotaoWhatsApp local="rodape" className="link-sublinhado">
              WhatsApp {site.whatsappExibicao}
            </BotaoWhatsApp>
          </p>
          <p>
            <a href={site.instagram} target="_blank" rel="noopener" className="link-sublinhado">
              Instagram {site.instagramHandle}
            </a>
          </p>
        </div>
        <div className="rodape-fim">
          <Link href="/privacidade">Política de privacidade</Link>
          <a href="https://www.universocriativo.me" target="_blank" rel="noopener">
            Desenvolvido por Universo Criativo
          </a>
        </div>
      </footer>

      <BarraMobile alvo="hero-acoes">Pedir orçamento pelo WhatsApp</BarraMobile>
    </>
  );
}
