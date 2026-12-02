import type { Metadata, Viewport } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import { site } from "@/site.config";
import { Rastreamento } from "@/components/Rastreamento";
import "./globals.css";

// Fontes servidas pelo próprio site (sem depender do Google Fonts): Bodoni Moda e Jost, licença OFL
const serif = localFont({ src: "./fonts/bodoni-moda.woff2", variable: "--fonte-serif", display: "swap", weight: "400 900" });
const sans = localFont({ src: "./fonts/jost.woff2", variable: "--fonte-sans", display: "swap", weight: "100 900" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.seo.titulo,
  description: site.seo.descricao,
  alternates: { canonical: "/" },
  openGraph: {
    title: site.seo.titulo,
    description: site.seo.descricao,
    images: [{ url: site.seo.imagem, width: 1030, height: 1280 }],
    locale: "pt_BR",
    type: "website",
    siteName: site.nomeCompleto,
  },
};

export const viewport: Viewport = { themeColor: "#EFEAE1" };

const dadosEstruturados = {
  "@context": "https://schema.org",
  "@type": "HomeGoodsStore",
  name: site.nomeCompleto,
  url: site.url,
  image: new URL(site.seo.imagem, site.url).toString(),
  telephone: "+" + site.whatsapp,
  areaServed: { "@type": "City", name: `${site.cidade}, ${site.uf}` },
  address: { "@type": "PostalAddress", addressLocality: site.cidade, addressRegion: site.uf, addressCountry: "BR" },
  sameAs: [site.instagram],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const gtm = site.rastreamento.gtmId;
  return (
    <html lang="pt-BR" className={`${serif.variable} ${sans.variable}`}>
      <body>
        {gtm && (
          <>
            <Script id="gtm" strategy="afterInteractive">
              {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtm}');`}
            </Script>
            <noscript>
              <iframe src={`https://www.googletagmanager.com/ns.html?id=${gtm}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} />
            </noscript>
          </>
        )}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados) }} />
        <Rastreamento />
        {children}
      </body>
    </html>
  );
}
