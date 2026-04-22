import { Link } from 'react-router-dom'
import { Icon } from '@/shared/components/Icon'
import { media } from '@/shared/data/site.mock'

const bento = [
  {
    id: 'noivas',
    title: 'Noivas',
    span: 'md:col-span-8 md:row-start-1 min-h-[220px] md:min-h-0',
    src: media.homeBentoNoivas,
    alt: 'Noivas — vestidos de noiva',
  },
  {
    id: 'ternos',
    title: 'Ternos',
    span: 'md:col-span-4 md:row-start-1 min-h-[220px] md:min-h-0',
    src: media.homeBentoTernos,
    alt: 'Ternos sob medida',
  },
  {
    id: 'madrinhas',
    title: 'Madrinhas',
    span: 'md:col-span-4 md:row-start-2 min-h-[220px] md:min-h-0',
    src: media.homeBentoMadrinhas,
    alt: 'Madrinhas',
  },
  {
    id: 'debutantes',
    title: 'Debutantes',
    span: 'md:col-span-8 md:row-start-2 min-h-[220px] md:min-h-0',
    src: media.homeBentoDebutantes,
    alt: 'Debutantes',
  },
] as const

export const HomeComponent = () => {
  return (
    <div className="overflow-x-hidden">
      <section className="relative flex min-h-[min(100svh,820px)] w-full items-center px-4 py-12 md:min-h-[640px] md:px-12 lg:min-h-[720px] lg:px-20">
        <div className="absolute inset-0 z-0">
          <img
            src={media.homeHero}
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/55 to-transparent" />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <span className="font-label mb-4 block text-xs tracking-[0.3em] text-primary uppercase">
            Coleção 2024
          </span>
          <h1 className="font-headline mb-6 max-w-4xl text-4xl leading-[1.05] tracking-tight text-primary sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
            Elegância <br />
            <span className="font-normal italic">Atemporal</span>
          </h1>
          <p className="mb-8 max-w-md text-base leading-relaxed text-on-surface-variant md:text-lg">
            Celebrando os momentos mais importantes da sua vida com alfaiataria
            de luxo e alta costura exclusiva.
          </p>
          <Link
            to="/agendamento"
            className="inline-flex items-center justify-center bg-gradient-to-r from-primary to-primary-container px-8 py-4 font-label text-sm font-bold tracking-widest text-white uppercase editorial-shadow transition-opacity hover:opacity-90 md:px-10 md:py-5"
          >
            Agende o seu horário
          </Link>
        </div>
      </section>

      <section className="bg-surface-container-low px-4 py-16 md:px-12 md:py-24 lg:px-20">
        <div className="mx-auto mb-10 flex max-w-7xl flex-col items-end gap-6 md:mb-16 md:flex-row md:justify-between">
          <div className="max-w-xl text-left">
            <h2 className="font-headline mb-3 text-3xl text-primary md:text-4xl">
              Nossas coleções
            </h2>
            <p className="text-on-surface-variant">
              A seleção certa para cada protagonista da cerimónia.
            </p>
          </div>
          <div className="hidden h-px flex-1 bg-outline-variant/30 md:block" />
          <span className="font-headline text-xl italic text-primary/35">
            L&apos;atelier
          </span>
        </div>

        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 md:h-[min(72vh,720px)] md:grid-cols-12 md:grid-rows-2 md:gap-6">
          {bento.map((item) => (
            <Link
              key={item.id}
              to="/colecoes"
              className={`group relative min-h-0 overflow-hidden rounded-xl bg-surface ${item.span}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/15" />
              <div className="absolute bottom-6 left-6 text-left text-white md:bottom-8 md:left-8">
                <h3 className="font-headline text-2xl md:text-4xl">{item.title}</h3>
                <div className="mt-2 h-1 w-12 bg-secondary-container" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-surface px-4 py-16 md:px-12 md:py-28 lg:px-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-xl shadow-2xl">
              <img
                src={media.homeTestimonial}
                alt="Casal feliz"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="glass-panel editorial-shadow absolute -bottom-8 right-0 hidden max-w-[16rem] rounded-xl p-6 md:block md:-right-6 lg:-bottom-10 lg:-right-10">
              <Icon name="format_quote" className="mb-3 text-3xl text-secondary" />
              <p className="font-body text-sm leading-relaxed text-on-surface-variant italic">
                &quot;A experiência de encontrar o vestido perfeito foi mágica.
                Atendimento impecável.&quot;
              </p>
              <p className="font-label mt-3 text-xs tracking-widest text-primary uppercase">
                — Mariana &amp; Roberto
              </p>
            </div>
          </div>
          <div className="space-y-10 text-left">
            <div>
              <h2 className="font-headline mb-4 text-3xl text-primary md:text-4xl">
                Histórias reais
              </h2>
              <p className="max-w-lg text-lg leading-relaxed text-on-surface-variant">
                Mais do que vestuário, entregamos confiança. Conheça quem
                escolheu a Modas a Rigor para os dias mais especiais.
              </p>
            </div>
            <div className="space-y-6">
              <article className="rounded-xl bg-surface-container-low p-6 md:p-8">
                <div className="mb-3 flex gap-1 text-secondary-fixed-dim">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Icon key={i} name="star" filled className="text-lg" />
                  ))}
                </div>
                <p className="font-body mb-3 text-on-surface">
                  &quot;O terno sob medida ficou absolutamente perfeito. Elogios
                  sem fim no casamento.&quot;
                </p>
                <span className="font-label text-xs tracking-tight text-primary uppercase">
                  — Carlos Eduardo
                </span>
              </article>
              <article className="rounded-xl bg-surface-container-low p-6 md:p-8">
                <div className="mb-3 flex gap-1 text-secondary-fixed-dim">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Icon key={i} name="star" filled className="text-lg" />
                  ))}
                </div>
                <p className="font-body mb-3 text-on-surface">
                  &quot;A minha filha brilhou no baile de debutante — cada
                  detalhe do vestido contava uma história.&quot;
                </p>
                <span className="font-label text-xs tracking-tight text-primary uppercase">
                  — Helena Souza
                </span>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 md:px-12 md:py-24 lg:px-20">
        <div className="relative mx-auto flex min-h-[360px] max-w-7xl items-center justify-center overflow-hidden rounded-3xl bg-primary px-6 py-16 text-center md:min-h-[400px]">
          <img
            src={media.homeCtaBg}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-20"
          />
          <div className="relative z-10 max-w-2xl">
            <h2 className="font-headline mb-4 text-3xl text-on-primary md:text-4xl lg:text-5xl">
              Comece a sua jornada hoje
            </h2>
            <p className="font-body mb-8 text-lg text-primary-fixed/90">
              Consultores de estilo prontos para uma experiência personalizada no
              atelier.
            </p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
              <Link
                to="/agendamento"
                className="inline-flex items-center justify-center rounded-md bg-secondary-container px-8 py-4 text-center font-label text-sm font-bold tracking-widest text-on-secondary-container uppercase transition-opacity hover:opacity-90 md:px-10 md:py-5"
              >
                Agendar consultoria
              </Link>
              <button
                type="button"
                className="border border-white/25 bg-transparent px-8 py-4 font-label text-sm tracking-widest text-white uppercase transition-colors hover:bg-white/10"
              >
                Ver localização
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
