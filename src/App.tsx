import { useAppSelector } from '@/store/hooks'
import { SignInPage } from '@/features/auth/SignInPage/SignInPage'
import { UserProfilePage } from '@/features/dashboard/UserProfilePage/UserProfilePage'

export function App() {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated)

  return (
    <div id="app">
      {isAuthenticated ? <UserProfilePage /> : <SignInPage />}
    </div>
  )
}
