import { NavLink } from 'react-router-dom'
import { Icon } from '@/shared/components/Icon'

type NavItem = {
  to: string
  label: string
  icon: string
  end?: boolean
}

const items: NavItem[] = [
  { to: '/', label: 'Atelier', icon: 'home_mini', end: true },
  { to: '/colecoes', label: 'Catálogo', icon: 'auto_awesome_motion' },
  { to: '/agendamento', label: 'Reservas', icon: 'event_note' },
  { to: '/nossa-historia', label: 'Sobre', icon: 'person_2' },
]

export const BottomNav = () => {
  return (
    <nav
      className="fixed bottom-0 left-0 z-50 flex w-full justify-around rounded-t-3xl bg-white/85 px-2 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-20px_40px_rgba(72,22,92,0.08)] backdrop-blur-3xl md:hidden"
      aria-label="Navegação principal"
    >
      {items.map(({ to, label, icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            [
              'flex min-w-0 flex-1 flex-col items-center justify-center rounded-2xl px-2 py-2 transition-colors',
              isActive
                ? 'bg-purple-100/60 text-purple-900'
                : 'text-purple-300 hover:text-purple-600',
            ].join(' ')
          }
        >
          <Icon name={icon} className="mb-0.5 text-[22px]" />
          <span className="max-w-full truncate font-label text-[10px] font-medium uppercase tracking-wide">
            {label}
          </span>
        </NavLink>
      ))}
    </nav>
  )
}
