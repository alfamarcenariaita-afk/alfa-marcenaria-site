import { obterPagina } from "../../lib/content";
import { obterConfig } from "../../lib/config";
import { construirMetadata } from "../../lib/metadata";
import { linkWhatsapp } from "../../lib/whatsapp";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata = construirMetadata({
  titulo: "Portas e janelas de madeira sob medida em Ouro Preto",
  descricao:
    "Portas, janelas e escadas de madeira sob medida fabricadas em Itabirito e entregues em Ouro Preto e distritos como Maracujá, Glaura e Tripui. Peça orçamento no WhatsApp.",
  caminho: "/ouro-preto",
  imagem: "/images/uploads/casa-alto-padrao-site.jpg",
});

export default function OuroPretoPage() {
  const pagina = obterPagina("ouro-preto");
  const contato = obterPagina("contato");
  const config = obterConfig();
  return (
    <section className="max-w-3xl mx-auto px-4 py-16">
      <Breadcrumbs itens={[{ nome: "Ouro Preto", caminho: "/ouro-preto" }]} />
      <h1 className="font-serif text-4xl font-bold mb-6 text-wood-900">{pagina.titulo}</h1>
      {pagina.imagem && (
        <img
          src={pagina.imagem}
          alt="Casa de alto padrão no Maracujá, distrito de Ouro Preto, com portas e janelas de madeira sob medida da Alfa Marcenaria"
          width={1600}
          height={900}
          className="w-full aspect-[16/9] object-cover rounded-xl shadow-sm mb-8"
        />
      )}
      <div className="prose prose-neutral" dangerouslySetInnerHTML={{ __html: pagina.corpoHtml }} />
      <p className="mt-8 text-wood-900">
        Para agilizar o orçamento, envie no WhatsApp seu nome, a cidade, o produto e a medida do vão.
      </p>
      <a
        href={linkWhatsapp(contato.whatsapp, "página de Ouro Preto")}
        className="inline-block mt-4 bg-wood-900 text-white px-7 py-3 rounded-lg font-semibold hover:bg-wood-800 transition-colors"
      >
        {config.textoBotaoContato}
      </a>
    </section>
  );
}
