import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  AUTH_SESSION_UPDATED,
  getAuthSession,
  getRoleLabel,
  isPasswordVerified,
  subscribeToAuth,
  type AppUser,
  type UserRole,
} from '../lib/auth'

export type UserProfile = {
  uid: string
  displayName: string
  email: string
  photoURL: string | null
  role: UserRole
  roleLabel: string
  roleCode: string
}

function userToProfile(user: AppUser): UserProfile {
  const email = user.email ?? ''
  const displayName =
    user.displayName?.trim() || email.split('@')[0] || 'User'
  const session = getAuthSession()

  return {
    uid: user.uid,
    displayName,
    email,
    photoURL: user.photoURL,
    role: session?.role ?? 'doctor',
    roleLabel: session ? getRoleLabel(session.role) : 'Doctor',
    roleCode: session?.roleCode ?? '',
  }
}

type AuthContextValue = {
  profile: UserProfile | null
  loading: boolean
}

const AuthContext = createContext<AuthContextValue>({
  profile: null,
  loading: true,
})

export function AuthProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let currentUser: AppUser | null = null

    const syncProfile = (user: AppUser | null) => {
      if (user && isPasswordVerified(user.uid)) {
        setProfile(userToProfile(user))
      } else {
        setProfile(null)
      }
      setLoading(false)
    }

    const unsubscribe = subscribeToAuth((user) => {
      currentUser = user
      syncProfile(user)
    })

    const onSessionUpdated = () => syncProfile(currentUser)
    window.addEventListener(AUTH_SESSION_UPDATED, onSessionUpdated)

    return () => {
      unsubscribe()
      window.removeEventListener(AUTH_SESSION_UPDATED, onSessionUpdated)
    }
  }, [])

  const value = useMemo(() => ({ profile, loading }), [profile, loading])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

/** Profile after Google sign-in + role access code. */
export function useAuthProfile() {
  return useContext(AuthContext)
}

/** @deprecated Use `useAuthProfile` to avoid clashing with `hooks/useAuth`. */
export function useAuth() {
  return useContext(AuthContext)
}
