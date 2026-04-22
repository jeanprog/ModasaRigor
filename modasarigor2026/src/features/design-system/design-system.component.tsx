import { designTokensMock } from '@/shared/data/site.mock'

export const DesignSystemComponent = () => {
  return (
    <main className="mx-auto max-w-6xl px-4 pb-12 pt-6 md:px-10 md:pt-10">
      <header className="mb-10 text-left">
        <h1 className="font-headline text-3xl text-primary md:text-4xl">
          Design system
        </h1>
        <p className="font-body mt-3 max-w-3xl text-on-surface-variant">
          Tokens alinhados ao export Stitch (Material 3 + tipografia Google:
          Noto Serif, Manrope, Inter).
        </p>
      </header>

      <section className="space-y-4 text-left">
        <h2 className="font-label text-xs font-semibold tracking-[0.14em] text-on-surface-variant uppercase">
          Cores
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {designTokensMock.map((t) => (
            <div
              key={t.name}
              className="overflow-hidden rounded-xl bg-surface-container-lowest shadow-sm ring-1 ring-outline-variant/35"
            >
              <div
                className="h-20 w-full"
                style={{ backgroundColor: t.hex }}
                title={t.hex}
              />
              <div className="p-3">
                <p className="font-label text-[11px] font-medium tracking-wider text-on-surface-variant uppercase">
                  {t.name}
                </p>
                <p className="font-mono text-sm text-on-surface">{t.hex}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 space-y-6 text-left">
        <h2 className="font-label text-xs font-semibold tracking-[0.14em] text-on-surface-variant uppercase">
          Tipografia
        </h2>
        <div className="grid gap-8 rounded-2xl bg-surface-container-low p-6 ring-1 ring-outline-variant/30 md:grid-cols-3">
          <div>
            <p className="font-label text-[10px] font-semibold tracking-wider text-on-surface-variant uppercase">
              Headline
            </p>
            <p className="font-headline mt-2 text-3xl font-semibold tracking-tight text-primary">
              Noto Serif
            </p>
          </div>
          <div>
            <p className="font-label text-[10px] font-semibold tracking-wider text-on-surface-variant uppercase">
              Corpo
            </p>
            <p className="font-body mt-2 text-xl font-medium text-on-surface">
              Manrope
            </p>
          </div>
          <div>
            <p className="font-label text-[10px] font-semibold tracking-wider text-on-surface-variant uppercase">
              Label
            </p>
            <p className="font-label mt-2 text-sm font-semibold tracking-wider text-on-surface uppercase">
              Inter
            </p>
          </div>
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-dashed border-outline-variant/55 bg-surface-container-lowest/70 p-6 text-left">
        <h2 className="font-headline text-xl text-primary">Regras rápidas</h2>
        <ul className="font-body mt-4 list-disc space-y-2 pl-5 text-sm text-on-surface-variant">
          <li>Superfícies em camadas — evitar grelhas com linhas duras.</li>
          <li>
            CTAs com gradiente <code className="text-primary">primary</code> →{' '}
            <code className="text-primary">primary-container</code>.
          </li>
          <li>Sombras editoriais roxas suaves (ver classe .editorial-shadow).</li>
        </ul>
      </section>
    </main>
  )
}
