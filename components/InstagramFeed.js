// components/InstagramFeed.js — secao estatica do Instagram.
// Usa imagens ja existentes no site, sem chave/token e sem chamada externa,
// para a secao sempre aparecer no final da pagina inicial, antes do rodape.

const PERFIL_INSTAGRAM = 'https://instagram.com/alfamarcenaria_ita';

const FOTOS = [
  {
    src: '/images/uploads/casa-alto-padrao-site.jpg',
    alt: 'Casa de alto padrão com marcenaria da Alfa',
  },
  {
    src: '/images/uploads/porta-ripada-painel-integrado-1600x900.jpg',
    alt: 'Porta ripada de madeira com painel integrado',
  },
  {
    src: '/images/uploads/escada-flutuante-madeira-1600x900.jpg',
    alt: 'Escada flutuante de madeira',
  },
  {
    src: '/images/uploads/catalogo-janela-veneziana.jpg',
    alt: 'Janela veneziana de madeira',
  },
];

export default function InstagramFeed() {
  return (
    <section aria-labelledby="instagram-titulo" className="bg-[#F8F3EC]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:py-16">
        <p className="text-center text-sm font-semibold uppercase tracking-widest text-gold-700">
          @alfamarcenaria_ita
        </p>
        <h2
          id="instagram-titulo"
          className="mt-2 text-center font-serif text-3xl font-bold text-wood-900 sm:text-4xl"
        >
          Acompanhe a Alfa no Instagram
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {FOTOS.map((foto) => (
            <a
              key={foto.src}
              href={PERFIL_INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver ${foto.alt} no Instagram da Alfa`}
              className="group block overflow-hidden rounded-xl border border-wood-100 bg-white shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-700 focus-visible:ring-offset-2"
            >
              <img
                src={foto.src}
                alt={foto.alt}
                loading="lazy"
                className="aspect-square h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
            </a>
          ))}
        </div>
        <div className="mt-8 text-center">
          <a
            href={PERFIL_INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-gold-700 hover:underline"
          >
            Ver mais no Instagram →
          </a>
        </div>
      </div>
    </section>
  );
}
