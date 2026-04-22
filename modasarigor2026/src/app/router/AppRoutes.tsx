import { Route, Routes } from 'react-router-dom'
import { AppShell } from '@/shared/components/layout/AppShell'
import { BookingPage } from '@/features/booking'
import { CollectionsPage } from '@/features/collections'
import { DesignSystemPage } from '@/features/design-system'
import { HistoryPage } from '@/features/history'
import { HomePage } from '@/features/home'

export const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route path="agendamento" element={<BookingPage />} />
        <Route path="nossa-historia" element={<HistoryPage />} />
        <Route path="colecoes" element={<CollectionsPage />} />
        <Route path="design-system" element={<DesignSystemPage />} />
      </Route>
    </Routes>
  )
}
