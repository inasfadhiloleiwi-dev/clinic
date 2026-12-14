import styles from './BottomNavigarion.module.css'
import { Bi } from '../../i18n/bi'
import { attr } from '../../i18n/translate'
import { allowedPages } from '../../lib/roles'

export type PageKey =
  | 'home'
  | 'input'
  | 'storage'
  | 'treatmentsMain'
  | 'prescription'
  | 'settings'
  | 'profile'

type SidebarProps = {
  active: PageKey
  onSelect: (page: PageKey) => void
}

export default function Sidebar({ active, onSelect }: SidebarProps) {
  const allowed = allowedPages()
  return (
    <aside className={styles.sidebar} dir="ltr">
      <nav className={styles.nav} aria-label="Main">
        {allowed.includes('home') && (<button
          className={`${styles.item} ${active === 'home' ? styles.active : ''}`}
          onClick={() => onSelect('home')}
          title={attr("Home")}
          aria-label="Home"
        >
          <span className={styles.icon}>🏠</span>
          <span className={styles.label}><Bi>Home</Bi></span>
        </button>)}
        {allowed.includes('storage') && (<button
          className={`${styles.item} ${active === 'storage' ? styles.active : ''}`}
          onClick={() => onSelect('storage')}
          title={attr("Patients")}
          aria-label="Patients"
        >
          <span className={styles.icon}>📦</span>
          <span className={styles.label}><Bi>Patients</Bi></span>
        </button>)}

        {allowed.includes('treatmentsMain') && (<button
          className={`${styles.item} ${active === 'treatmentsMain' ? styles.active : ''}`}
          onClick={() => onSelect('treatmentsMain')}
          title={attr("Treatments")}
          aria-label="Treatments"
        >
          <span className={styles.icon}>💊</span>
          <span className={styles.label}><Bi>Treatments</Bi></span>
        </button>)}



        {allowed.includes('prescription') && (<button
          className={`${styles.item} ${active === 'prescription' ? styles.active : ''}`}
          onClick={() => onSelect('prescription')}
          title={attr("Prescription")}
          aria-label="Prescription"
        >
          <span className={styles.icon}>📄</span>
          <span className={styles.label}><Bi>Prescription</Bi></span>
        </button>)}

        {allowed.includes('settings') && (<button
          className={`${styles.item} ${active === 'settings' ? styles.active : ''}`}
          onClick={() => onSelect('settings')}
          title={attr("Settings")}
          aria-label="Settings"
        >
          <span className={styles.icon}>⚙️</span>
          <span className={styles.label}><Bi>Settings</Bi></span>
        </button>)}
      </nav>
    </aside>
  )
}


