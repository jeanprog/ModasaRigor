import { NavLink, Outlet } from 'react-router-dom'
import { Icon } from '@/shared/components/Icon'
import { BottomNav } from '@/shared/components/layout/BottomNav'

const desktopNav: { to: string; label: string; end?: boolean }[] = [
  { to: '/', label: 'Início', end: true },
  { to: '/colecoes', label: 'Coleções' },
  { to: '/agendamento', label: 'Agendar' },
  { to: '/nossa-historia', label: 'História' },
  { to: '/design-system', label: 'Design' },
]

const deskLink = ({ isActive }: { isActive: boolean }) =>
  [
    'rounded-full px-3 py-1.5 font-label text-xs font-semibold uppercase tracking-wider transition-colors',
    isActive
      ? 'bg-primary text-white shadow-[0_10px_30px_rgba(72,22,92,0.12)]'
      : 'text-on-surface-variant hover:bg-surface-container-low',
  ].join(' ')

export const AppShell = () => {
  return (
    <div className="min-h-dvh min-h-[max(100dvh,780px)] bg-surface font-body text-on-surface antialiased selection:bg-secondary-container selection:text-on-secondary-container">
      <header className="fixed top-0 z-50 flex h-16 w-full items-center gap-3 bg-white/75 px-4 shadow-[0_10px_30px_rgba(72,22,92,0.04)] backdrop-blur-2xl md:gap-6 md:px-8">
        <button
          type="button"
          className="shrink-0 rounded-lg text-purple-900 transition active:scale-95 md:hidden"
          aria-label="Menu"
        >
          <Icon name="menu" />
        </button>
        <div className="flex min-w-0 flex-1 justify-center md:flex-none md:justify-start">
          <NavLink
            to="/"
            className="truncate font-headline text-sm font-semibold uppercase tracking-[0.18em] text-purple-900 sm:text-base"
          >
            Modas a Rigor
          </NavLink>
        </div>
        <nav
          className="hidden min-w-0 flex-1 flex-wrap items-center justify-center gap-1 md:flex"
          aria-label="Secções"
        >
          {desktopNav.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end} className={deskLink}>
              {label}
            </NavLink>
          ))}
        </nav>
        <button
          type="button"
          className="shrink-0 rounded-lg text-purple-900 transition active:scale-95"
          aria-label="Cesto"
        >
          <Icon name="shopping_bag" />
        </button>
      </header>

      <div className="mx-auto min-w-0 pt-16 pb-28 md:max-w-[1600px] md:px-6 md:pb-12">
        <Outlet />
      </div>

      <BottomNav />
    </div>
  )
}
