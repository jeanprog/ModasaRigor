import { catalogProducts, media } from '@/shared/data/site.mock'

export const CollectionsComponent = () => {
  const featured = catalogProducts[0]
  const [p1, p2, p3] = catalogProducts.slice(1)

  return (
    <main className="mx-auto max-w-7xl px-4 pb-8 pt-6 md:px-10 md:pt-10 lg:px-16">
      <header className="mb-10 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:gap-12">
        <div className="md:w-1/2">
          <span className="font-label mb-3 block text-xs tracking-[0.2em] text-secondary uppercase">
            Coleção
          </span>
          <h1 className="font-headline text-4xl leading-tight tracking-tighter text-primary md:text-6xl lg:text-7xl">
            Ocasião <br />
            <span className="italic text-primary-fixed-dim">de excelência</span>
          </h1>
        </div>
        <div className="md:mt-0 md:w-1/2">
          <p className="font-body max-w-md text-lg leading-relaxed text-on-surface-variant">
            Traje formal para marcos da vida — do smoking sob medida ao vestido
            de arquivo.
          </p>
        </div>
      </header>

      <section className="sticky top-16 z-30 mb-10 md:top-20">
        <div className="flex flex-wrap items-center gap-3 rounded-xl bg-surface-container-low/85 p-3 shadow-sm backdrop-blur-xl md:gap-4 md:p-4">
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg bg-surface-container-lowest px-3 py-2 text-left transition-colors hover:bg-surface-container md:px-4"
          >
            <span className="font-label text-[10px] tracking-wider text-on-surface-variant uppercase">
              Categoria
            </span>
            <span className="font-body text-sm font-bold text-primary">
              Todas
            </span>
          </button>
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg bg-surface-container-lowest px-3 py-2 md:px-4"
          >
            <span className="font-label text-[10px] tracking-wider text-on-surface-variant uppercase">
              Estilo
            </span>
            <span className="font-body text-sm font-bold text-primary">
              Black tie
            </span>
          </button>
          <span className="font-label ml-auto hidden text-[10px] tracking-widest text-outline-variant uppercase md:inline">
            Resultados mock: 84
          </span>
          <button
            type="button"
            className="w-full rounded-md bg-primary px-5 py-2 font-label text-[10px] tracking-widest text-on-primary uppercase transition-opacity hover:opacity-90 md:ml-2 md:w-auto"
          >
            Aplicar
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
        <article className="group relative overflow-hidden rounded-lg bg-surface-container md:col-span-8">
          <div className="aspect-video overflow-hidden md:aspect-[16/10]">
            <img
              src={featured.image}
              alt={featured.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/70 to-transparent p-6 md:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="text-left text-white">
                <span className="font-label mb-1 block text-xs tracking-[0.2em] text-secondary-fixed uppercase">
                  {featured.tag}
                </span>
                <h2 className="font-headline text-2xl md:text-3xl">
                  {featured.title}
                </h2>
                <p className="font-body mt-1 text-sm text-white/85">
                  {featured.subtitle}
                </p>
              </div>
              <div className="text-left text-white sm:text-right">
                <span className="font-label text-xs text-white/70">
                  Desde
                </span>
                <p className="font-headline text-2xl text-secondary-fixed">
                  {featured.price}
                </p>
                <button
                  type="button"
                  className="font-label mt-3 block w-full rounded-md bg-secondary-container px-6 py-3 text-xs tracking-widest text-on-secondary-container uppercase transition-transform hover:scale-105 sm:ml-auto sm:w-auto"
                >
                  Reservar
                </button>
              </div>
            </div>
          </div>
        </article>

        {[p1, p2].map((p) => (
          <article key={p.id} className="group flex flex-col md:col-span-4">
            <div className="mb-4 aspect-[3/4] overflow-hidden rounded-lg bg-surface-container-low md:mb-6">
              <img
                src={p.image}
                alt={p.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <div className="px-1 text-left">
              <h3 className="font-headline mb-2 text-lg text-primary md:text-xl">
                {p.title}
              </h3>
              <p className="font-body mb-3 text-sm text-on-surface-variant">
                {p.subtitle}
              </p>
              <div className="flex items-center justify-between">
                <span className="font-headline text-lg text-secondary">
                  {p.price}
                </span>
                <button
                  type="button"
                  className="font-label border-b border-primary/25 pb-1 text-[10px] tracking-widest text-primary uppercase transition-all hover:border-primary"
                >
                  Ver peça
                </button>
              </div>
            </div>
          </article>
        ))}

        <div className="relative flex flex-col justify-center overflow-hidden rounded-lg bg-primary p-8 md:col-span-8 md:p-12">
          <img
            src={media.catalogWide}
            alt=""
            className="absolute top-0 right-0 h-full w-1/2 object-cover opacity-25 mix-blend-overlay"
          />
          <div className="relative z-10 max-w-md text-left text-on-primary">
            <span className="font-label mb-3 block text-[10px] tracking-[0.3em] text-secondary-fixed uppercase">
              Experiência
            </span>
            <h3 className="font-headline mb-4 text-3xl leading-tight md:text-4xl">
              Consulta virtual
            </h3>
            <p className="font-body mb-6 text-lg text-primary-fixed">
              Vide chamada com alfaiates para medidas e styling — mock.
            </p>
            <button
              type="button"
              className="rounded-md bg-secondary px-6 py-3 font-label text-xs tracking-widest text-on-secondary uppercase transition-colors hover:bg-secondary-fixed"
            >
              Marcar sessão
            </button>
          </div>
        </div>

        {p3 ? (
          <article className="group flex flex-col md:col-span-4">
            <div className="mb-4 aspect-[3/4] overflow-hidden rounded-lg bg-surface-container-low md:mb-6">
              <img
                src={p3.image}
                alt={p3.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <div className="px-1 text-left">
              <h3 className="font-headline mb-2 text-lg text-primary md:text-xl">
                {p3.title}
              </h3>
              <p className="font-body mb-3 text-sm text-on-surface-variant">
                {p3.subtitle}
              </p>
              <div className="flex items-center justify-between">
                <span className="font-headline text-lg text-secondary">
                  {p3.price}
                </span>
                <button
                  type="button"
                  className="font-label border-b border-primary/25 pb-1 text-[10px] tracking-widest text-primary uppercase transition-all hover:border-primary"
                >
                  Ver peça
                </button>
              </div>
            </div>
          </article>
        ) : null}
      </div>
    </main>
  )
}
