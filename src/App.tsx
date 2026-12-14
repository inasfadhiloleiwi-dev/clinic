import { useState, useEffect, useCallback, lazy, Suspense } from 'react'
import Spinner from './components/Spinner/Spinner'
import StorageSetup from './components/StorageSetup/StorageSetup'
import { useStorage } from './context/StorageContext'
import Sidebar from './components/navigation/BottomNavigarion'
import type { PageKey } from './components/navigation/BottomNavigarion'
import HeaderNavigation from './components/navigation/HeaderNavigation'
import { isPasswordVerified, subscribeToAuth } from './lib/auth'
import { getStoredDriveToken } from './services/googleDriveService'
import { getDriveAccountEmail, isDriveAccountLinked } from './services/syncPreferences'
import { addRecord, updateRecord, getRecord } from './lib/patients'
import { addTreatment, updateTreatment, getTreatment } from './lib/treatments'
import { allowedPages, currentRole } from './lib/roles'

const landingPage = (): PageKey => (currentRole() === 'pharmacy' ? 'treatmentsMain' : 'home')

const Login = lazy(() => import('./pages/Login/Login'))
const Home = lazy(() => import('./pages/Home/Home'))
const StorageData = lazy(() => import('./pages/StorageData/StorageData'))
const StorageTreatments = lazy(() => import('./pages/Treatments/StorageTreatments'))
const Prescription = lazy(() => import('./pages/Prescription/Prescription'))
const Settings = lazy(() => import('./pages/Settings/Settings'))
const Profile = lazy(() => import('./pages/profile/Profile'))
const InputData = lazy(() => import('./pages/InputData/InputData'))

type Page = 'login' | PageKey

export default function App() {
  const { loading, needsSetup, needsPermission, linkingDrive } = useStorage()
  const [page, setPage] = useState<Page | null>(null)
  const [previousPage, setPreviousPage] = useState<Page>('home')
  const [editingId, setEditingId] = useState<string | undefined>(undefined)
  const [initialValues, setInitialValues] = useState<Record<string, string> | undefined>(undefined)
  const [initialCategory, setInitialCategory] = useState<'Child' | 'Woman' | 'Geriatric' | undefined>(undefined)

  // Get page title based on current page
  const getPageTitle = (currentPage: Page): string => {
    switch (currentPage) {
      case 'home':
        return 'Home'
      case 'storage':
        return 'Patients'
      case 'input':
        return 'Input Data'
      case 'treatmentsMain':
        return 'Treatments'

      case 'prescription':
        return 'Prescription'
      case 'settings':
        return 'Settings'
      case 'profile':
        return 'Profile'
      default:
        return 'Application'
    }
  }

  const handleSaveInput = async (values: Record<string, string>, idOrCategory?: string, category?: 'Child' | 'Woman' | 'Geriatric' | 'treatments') => {
    try {
      // Check if this is a treatments call (category will be 'treatments')
      if (category === 'treatments') {
        // Use treatments storage for treatment data
        if (idOrCategory) {
          await updateTreatment(idOrCategory, values)
        } else {
          await addTreatment(values)
        }
        setEditingId(undefined)
        setInitialValues(undefined)
        // Stay on the same page for treatments
      } else {
        // Use regular records storage for other data
        // For InputData, idOrCategory is actually the category
        const actualCategory = idOrCategory as 'Child' | 'Woman' | 'Geriatric'
        // Always add new record for Save button
        await addRecord(values, actualCategory)
        setEditingId(undefined)
        setInitialValues(undefined)
        setInitialCategory(undefined)
        // Don't navigate - stay on the same page
      }
    } catch (error) {
      console.error('Error saving record:', error)
      // You might want to show an error notification here
    }
  }

  const handleOverwriteInput = async (values: Record<string, string>, category?: 'Child' | 'Woman' | 'Geriatric') => {
    try {
      if (editingId) {
        // Update existing record
        await updateRecord(editingId, values, category)
        setEditingId(undefined)
        setInitialValues(undefined)
        setInitialCategory(undefined)
      }
    } catch (error) {
      console.error('Error updating record:', error)
    }
  }

  // Load initial values when editingId changes
  useEffect(() => {
    const loadInitialValues = async () => {
      if (editingId) {
        try {
          // Try to get treatment first
          let record = await getTreatment(editingId)
          if (record) {
            setInitialValues(record.values)
            return
          }
          
          // If not found in treatments, try regular records
          record = await getRecord(editingId)
          if (record) {
            setInitialValues(record.values)
          }
        } catch (error) {
          console.error('Error loading initial values:', error)
        }
      } else {
        setInitialValues(undefined)
        setInitialCategory(undefined)
      }
    }
    
    loadInitialValues()
  }, [editingId])

  const handleLoginSuccess = useCallback(() => setPage(landingPage()), [])

  useEffect(() => {
    const unsubscribe = subscribeToAuth((user) => {
      const verified = Boolean(user && isPasswordVerified(user.uid))
      const email = user?.email ?? ''
      const linked = getDriveAccountEmail()
      const driveReady =
        verified &&
        isDriveAccountLinked() &&
        Boolean(getStoredDriveToken()) &&
        linked?.toLowerCase() === email.trim().toLowerCase()

      if (driveReady) {
        setPage((current) => (current === null || current === 'login' ? landingPage() : current))
      } else {
        setPage('login')
      }
    })
    return unsubscribe
  }, [])

  if (loading || page === null) {
    return <Spinner fullScreen message="Loading application…" />
  }

  if (page === 'login') {
    return (
      <Suspense fallback={<Spinner fullScreen message="Loading sign-in…" />}>
        <Login onSuccess={handleLoginSuccess} />
      </Suspense>
    )
  }

  // A role never sees a page it is not allowed to open.
  if (!allowedPages().includes(page)) {
    setPage(landingPage())
    return <Spinner fullScreen message="Loading…" />
  }

  if (needsSetup || needsPermission || linkingDrive) {
    return <StorageSetup />
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'auto' }}>
      <HeaderNavigation
        pageTitle={getPageTitle(page)}
        onBack={
          page !== 'home'
            ? () => {
                setEditingId(undefined)
                setInitialValues(undefined)
                setInitialCategory(undefined)
                setPage(previousPage)
              }
            : undefined
        }
        showBackButton={page !== 'home' && page !== 'treatmentsMain'}
        onOpenProfile={() => {
          if (page !== 'profile') {
            setPreviousPage(page)
            setPage('profile')
          }
        }}
        isProfileActive={page === 'profile'}
      />
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          flex: 1,
          alignItems: page === 'home' ? 'flex-start' : 'stretch',
          minHeight: 0,
        }}
      >
        <Sidebar active={page as PageKey} onSelect={(p) => {
          // Store previous page before navigating
          if (p !== page) {
            setPreviousPage(page)
          }
          // Close edit mode when navigating to a different page
          if (p !== 'treatmentsMain') {
            setEditingId(undefined)
            setInitialValues(undefined)
            setInitialCategory(undefined)
          }
          setPage(p)
        }} />
        <main
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'stretch',
            boxSizing: 'border-box',
            overflowY: 'auto',
            overflowX: 'hidden',
            minWidth: 0,
            minHeight: page === 'home' ? 'auto' : 0,
            height: page === 'home' ? 'auto' : '100%',
            alignSelf: page === 'home' ? 'flex-start' : 'stretch',
            width: '100%',
          }}
        >
          <Suspense fallback={<Spinner centered message="Loading page…" />}>
            {page === 'home' && <Home />}
            {page === 'storage' && <StorageData onSaveInput={handleSaveInput} />}
            {page === 'treatmentsMain' && (
              <StorageTreatments
                onSaveTreatment={handleSaveInput}
                externalEditId={editingId}
                externalEditValues={initialValues}
                onExternalEditConsumed={() => {
                  setEditingId(undefined)
                  setInitialValues(undefined)
                }}
              />
            )}
            {page === 'input' && (
              <InputData
                onSave={handleSaveInput}
                editingId={editingId}
                initialValues={initialValues}
                initialCategory={initialCategory}
                onOverwrite={handleOverwriteInput}
              />
            )}
            {page === 'prescription' && <Prescription />}
            {page === 'settings' && <Settings />}
            {page === 'profile' && <Profile onLogout={() => setPage('login')} />}
          </Suspense>
        </main>
      </div>
    </div>
  )
}
