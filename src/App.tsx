import { useAppSelector } from '@/store/hooks'
import { SignInPage } from '@/features/auth/SignInPage/SignInPage'
import { SubscriptionHistoryPage } from '@/features/subscription-history/SubscriptionHistoryPage/SubscriptionHistoryPage'

export function App() {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated)

  if (!isAuthenticated) return <SignInPage />

  // Render SubscriptionHistoryPage as the main authenticated view
  return (
    <div id="app">
      <SubscriptionHistoryPage />
    </div>
  )
}
