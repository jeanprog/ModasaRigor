import type { FormEvent } from 'react'
import { Icon } from '@/shared/components/Icon'
import { garmentOptions, media } from '@/shared/data/site.mock'

const field =
  'w-full rounded-lg border-0 bg-surface-container-high p-4 font-body text-on-surface placeholder:text-outline-variant transition-all focus:ring-1 focus:ring-primary/20 focus:outline-none'

export const BookingComponent = () => {
  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
  }

  return (
    <main className="mx-auto max-w-7xl px-4 pb-8 pt-6 md:px-12 md:pt-8 lg:px-24">
      <header className="mb-10 grid grid-cols-1 items-end gap-8 lg:mb-16 lg:grid-cols-12">
        <div className="text-left lg:col-span-7">
          <h1 className="font-headline text-4xl leading-tight tracking-tight text-primary sm:text-5xl md:text-6xl lg:text-7xl">
            Comece a sua{' '}
            <span className="font-normal italic">transformação</span>
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-on-surface-variant md:text-lg">
            Alfaiataria e aluguer de luxo. As nossas consultoras ajudam a
            compor o look certo para os momentos que importam.
          </p>
        </div>
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <div className="w-full max-w-md rounded-lg bg-secondary-container p-1 editorial-shadow">
            <img
              src={media.bookingHero}
              alt="Detalhe de alfaiataria"
              className="aspect-[4/5] w-full rounded-md object-cover"
            />
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <section className="rounded-xl bg-surface-container-lowest p-6 editorial-shadow md:p-10 lg:col-span-8 lg:p-12">
          <div className="mb-8 text-left md:mb-10">
            <span className="font-label mb-2 block text-xs font-bold tracking-[0.2em] text-secondary uppercase">
              Reservas
            </span>
            <h2 className="font-headline text-2xl text-primary md:text-3xl">
              Marque a sua consulta
            </h2>
          </div>
          <form className="space-y-8 text-left" onSubmit={onSubmit}>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <label
                  className="font-label text-[10px] tracking-wider text-outline uppercase"
                  htmlFor="fullname"
                >
                  Nome completo
                </label>
                <input
                  id="fullname"
                  className={field}
                  placeholder="O seu nome"
                  type="text"
                  autoComplete="name"
                />
              </div>
              <div className="space-y-2">
                <label
                  className="font-label text-[10px] tracking-wider text-outline uppercase"
                  htmlFor="email"
                >
                  Email
                </label>
                <input
                  id="email"
                  className={field}
                  placeholder="nome@email.com"
                  type="email"
                  autoComplete="email"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <label
                  className="font-label text-[10px] tracking-wider text-outline uppercase"
                  htmlFor="event"
                >
                  Data do evento
                </label>
                <div className="relative">
                  <input
                    id="event"
                    className={`${field} pr-12`}
                    type="date"
                  />
                  <Icon
                    name="calendar_today"
                    className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-outline"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label
                  className="font-label text-[10px] tracking-wider text-outline uppercase"
                  htmlFor="garment"
                >
                  Tipo de peça
                </label>
                <select id="garment" className={`${field} appearance-none`}>
                  {garmentOptions.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <label
                className="font-label text-[10px] tracking-wider text-outline uppercase"
                htmlFor="notes"
              >
                Notas ou pedidos especiais
              </label>
              <textarea
                id="notes"
                className={`${field} resize-none`}
                placeholder="Descreva a ocasião e preferências de estilo…"
                rows={4}
              />
            </div>
            <div className="flex flex-col gap-4 pt-2 md:flex-row">
              <button
                type="submit"
                className="flex-1 rounded-lg bg-gradient-to-r from-primary to-primary-container py-4 font-label text-sm font-bold tracking-widest text-white uppercase transition-all hover:opacity-90 active:scale-[0.98]"
              >
                Pedir horário
              </button>
              <button
                type="button"
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#25D366] py-4 font-label text-sm font-bold tracking-widest text-white uppercase transition-all hover:opacity-90 active:scale-[0.98]"
              >
                <Icon name="chat" filled />
                WhatsApp
              </button>
            </div>
          </form>
        </section>

        <aside className="space-y-8 lg:col-span-4">
          <div className="overflow-hidden rounded-xl editorial-shadow">
            <div className="relative h-56 md:h-64">
              <img
                src={media.bookingMap}
                alt=""
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-primary/20 backdrop-blur-[2px]">
                <div className="rounded-full bg-white p-3 shadow-2xl">
                  <Icon name="location_on" filled className="text-3xl text-primary" />
                </div>
              </div>
            </div>
            <div className="space-y-6 bg-surface-container-low p-6 md:p-8">
              <div>
                <h3 className="font-headline mb-2 text-xl text-primary">
                  Atelier principal
                </h3>
                <p className="font-body leading-relaxed text-on-surface-variant">
                  Rua da Elegância, 128
                  <br />
                  4.º andar, escritório 402
                  <br />
                  Lisboa, 1250-001
                </p>
              </div>
              <div className="flex flex-col gap-3 border-t border-outline-variant/20 pt-6">
                <div className="flex items-center gap-3">
                  <Icon name="schedule" className="text-secondary text-sm" />
                  <span className="font-label text-xs tracking-wide text-on-surface uppercase">
                    Seg — Sáb: 10:00 — 20:00
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon name="call" className="text-secondary text-sm" />
                  <span className="font-label text-xs tracking-wide text-on-surface uppercase">
                    +351 21 234 5678
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl bg-primary p-8 text-white editorial-shadow">
            <div className="relative z-10">
              <Icon
                name="diamond"
                filled
                className="mb-4 text-4xl text-secondary-fixed"
              />
              <h3 className="font-headline mb-2 text-2xl italic">
                Prova virtual
              </h3>
              <p className="font-body mb-6 text-sm leading-relaxed text-primary-fixed">
                Não pode deslocar-se? Sessão de drapeado digital com a nossa
                equipa.
              </p>
              <span className="inline-flex items-center gap-2 font-label text-[10px] font-bold tracking-widest text-secondary-fixed uppercase transition-all hover:gap-4">
                Saber mais <Icon name="arrow_forward" className="text-sm" />
              </span>
            </div>
            <div className="absolute -right-8 -bottom-8 h-32 w-32 rounded-full bg-primary-container opacity-50 blur-3xl" />
          </div>
        </aside>
      </div>
    </main>
  )
}
