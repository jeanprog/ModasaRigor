import { Link } from 'react-router-dom'
import { Icon } from '@/shared/components/Icon'
import { media } from '@/shared/data/site.mock'

export const HistoryComponent = () => {
  return (
    <div className="overflow-x-hidden">
      <section className="relative flex min-h-[560px] items-center overflow-hidden bg-surface-container-low px-4 py-16 md:min-h-[640px] md:px-12 lg:min-h-[707px] lg:px-24">
        <div className="relative z-10 max-w-2xl text-left">
          <span className="font-label mb-4 block text-sm tracking-[0.2em] text-primary uppercase">
            Desde 2014
          </span>
          <h1 className="font-headline mb-6 text-5xl leading-none tracking-tighter text-primary md:text-7xl lg:text-8xl">
            Uma década a{' '}
            <span className="italic text-secondary">criar sonhos</span>
          </h1>
          <p className="font-body mb-8 max-w-lg text-lg leading-relaxed text-on-surface-variant">
            A Modas a Rigor desenha a silhueta da celebração: não alugamos só
            roupa — curamos a confiança para os momentos decisivos.
          </p>
          <Link
            to="/agendamento"
            className="inline-block bg-gradient-to-r from-primary to-primary-container px-8 py-4 font-label text-sm tracking-widest text-white uppercase transition-all hover:opacity-90"
          >
            Visitar o atelier
          </Link>
        </div>
        <div className="pointer-events-none absolute top-12 right-0 bottom-12 hidden w-1/2 items-center justify-center opacity-100 lg:flex">
          <div className="relative h-full max-h-[600px] w-full max-w-[450px]">
            <img
              src={media.historyHero}
              alt="Alfaiate a trabalhar"
              className="h-full w-full rounded-xl object-cover shadow-2xl"
            />
            <div className="absolute -bottom-8 -left-8 max-w-[240px] rounded-xl bg-secondary-container p-6 shadow-xl">
              <p className="font-headline text-xl leading-tight text-on-secondary-container italic">
                &quot;Cada ponto carrega a memória de uma festa.&quot;
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 md:px-12 md:py-24 lg:px-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-12">
          <div className="group relative flex flex-col justify-center overflow-hidden rounded-2xl bg-surface-container-lowest p-8 md:col-span-7 md:p-12">
            <div className="relative z-10 text-left">
              <h2 className="font-headline mb-4 text-3xl text-primary md:text-4xl">
                A experiência do atelier
              </h2>
              <p className="font-body mb-6 text-lg leading-relaxed text-on-surface-variant">
                Um espaço colaborativo: a sua visão encontra o nosso ofício.
                Da primeira medida ao último ajuste, cada passo é pensado para
                que a peça pareça segunda pele.
              </p>
              <div className="flex items-center gap-3 font-bold text-secondary">
                <Icon name="diamond" />
                <span className="font-label text-sm tracking-widest uppercase">
                  Consultoria exclusiva
                </span>
              </div>
            </div>
            <div className="absolute -right-[10%] -bottom-[10%] rotate-12 opacity-10 transition-transform duration-700 group-hover:scale-110">
              <Icon name="architecture" className="text-[200px] md:text-[300px]" />
            </div>
          </div>
          <div className="h-72 overflow-hidden rounded-2xl md:col-span-5 md:h-auto md:min-h-[320px]">
            <img
              src={media.historyBoutique}
              alt="Interior da boutique"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-between rounded-2xl bg-primary p-8 text-on-primary md:col-span-4 md:p-10">
            <Icon
              name="verified"
              className="text-4xl text-on-primary-container"
            />
            <div>
              <h3 className="font-headline mb-3 text-2xl">Qualidade total</h3>
              <p className="font-body text-sm text-on-primary-container/85">
                Tecidos selecionados, manutenção rigorosa e acabamentos que
                honram o evento.
              </p>
            </div>
          </div>
          <div className="flex flex-col items-center gap-6 rounded-2xl bg-surface-container-high p-8 md:col-span-8 md:flex-row md:p-10">
            <div className="flex-1 text-left">
              <h3 className="font-headline mb-3 text-2xl text-primary">
                Sonhos com forma
              </h3>
              <p className="font-body text-on-surface-variant">
                Tornar a alta costura acessível — casamento, gala ou baile —
                com o mesmo rigor de alfaiate.
              </p>
            </div>
            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-secondary">
              <Icon name="auto_awesome" className="text-4xl text-white" />
            </div>
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-white py-16 md:py-24">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-12 px-4 md:px-12 lg:flex-row lg:items-center lg:gap-16 lg:px-24">
          <div className="relative w-full lg:w-1/2">
            <div className="absolute -top-12 -left-12 h-64 w-64 rounded-full bg-primary-container/5 blur-3xl" />
            <img
              src={media.historyPhilosophy}
              alt="Fato clássico"
              className="relative z-10 aspect-[4/5] w-full rounded-xl object-cover shadow-2xl"
            />
          </div>
          <div className="w-full text-left lg:w-1/2 lg:pl-8">
            <h2 className="font-headline mb-6 text-4xl leading-tight text-primary md:text-5xl">
              A alma da <br />
              <span className="italic">Modas a Rigor</span>
            </h2>
            <ul className="space-y-8">
              <li className="flex gap-4">
                <Icon name="history_edu" className="shrink-0 text-3xl text-secondary" />
                <div>
                  <h4 className="font-headline mb-1 text-xl text-primary">
                    Legado em construção
                  </h4>
                  <p className="font-body text-on-surface-variant">
                    De oficina de bairro a referência em traje formal — mérito
                    de quem veste histórias.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <Icon
                  name="face_retouching_natural"
                  className="shrink-0 text-3xl text-secondary"
                />
                <div>
                  <h4 className="font-headline mb-1 text-xl text-primary">
                    Provos personalizados
                  </h4>
                  <p className="font-body text-on-surface-variant">
                    Cada aluguer ajustado às suas medidas para silhueta
                    impecável.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <Icon name="eco" className="shrink-0 text-3xl text-secondary" />
                <div>
                  <h4 className="font-headline mb-1 text-xl text-primary">
                    Elegância responsável
                  </h4>
                  <p className="font-body text-on-surface-variant">
                    Aluguer prolonga a vida das peças nobres e reduz desperdício.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 md:px-12 md:py-24">
        <div className="glass-panel editorial-shadow mx-auto max-w-4xl rounded-[2rem] p-10 text-center shadow-[0_20px_40px_rgba(72,22,92,0.08)] md:p-16">
          <h2 className="font-headline mb-4 text-3xl text-primary italic md:text-4xl lg:text-5xl">
            Pronto para a transformação?
          </h2>
          <p className="font-body mx-auto mb-8 max-w-xl text-lg text-on-surface-variant">
            Reserve a sua consulta privada e encontre a peça que fala por si.
          </p>
          <Link
            to="/agendamento"
            className="inline-block bg-secondary px-8 py-4 font-label text-sm tracking-[0.2em] text-on-secondary-container uppercase shadow-lg transition-colors hover:bg-secondary-fixed"
          >
            Marcar consulta
          </Link>
        </div>
      </section>
    </div>
  )
}
