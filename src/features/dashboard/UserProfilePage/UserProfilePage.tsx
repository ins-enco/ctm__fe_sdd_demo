import { useState } from 'react'
import { StatCard } from '@/components/ui/StatCard/StatCard'
import { Footer } from '@/components/ui/Footer/Footer'
import { CaretDownIcon } from '@/components/ui/icons/CaretDownIcon'
import { useAppSelector } from '@/store/hooks'
import {
  ASSET_BG_DASHBOARD,
  ASSET_CTM_LOGO_DASHBOARD,
  ASSET_BLUR_CIRCLE_LARGE,
  ASSET_BLUR_CIRCLE_MINI,
  ASSET_FLAG_FR,
  ASSET_ICON_WALLET,
  ASSET_ICON_ARROWS_UP_DOWN,
  ASSET_ICON_TREND_UP,
  ASSET_ICON_SQUARES_FOUR,
  ASSET_ICON_LIST,
  ASSET_ICON_ADD,
} from '@/assets/figma'
import styles from './UserProfilePage.module.css'

const STAT_CARDS = [
  { label: 'TOTAL EQUITY', value: '0,00', unit: '€', variant: 'large' as const },
  { label: 'ACCOUNTS', value: '0', iconUrl: ASSET_ICON_WALLET, variant: 'small' as const },
  { label: 'OVERALL NET P/L', value: '0.0', unit: '%', iconUrl: ASSET_ICON_ARROWS_UP_DOWN, variant: 'small' as const },
  { label: 'OVERALL PROFIT', value: '0,00', unit: '€', iconUrl: ASSET_ICON_TREND_UP, variant: 'small' as const },
]

export function UserProfilePage() {
  const user = useAppSelector((state) => state.auth.user)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  if (!user) return null

  return (
    <div className={styles.layout}>
      {/* ── Sidebar ── */}
      <aside className={styles.sidebar} aria-label="Main navigation">
        <div className={styles.sidebarLogo}>
          <img src={ASSET_CTM_LOGO_DASHBOARD} alt="CTM" width={40} height={40} />
        </div>
        <nav className={styles.sidebarNav}>
          <button
            type="button"
            className={`${styles.navBtn} ${styles.navBtnActive}`}
            aria-label="Dashboard"
            aria-current="page"
          >
            <img src={ASSET_ICON_SQUARES_FOUR} alt="" className={styles.navIcon} />
          </button>
          <button
            type="button"
            className={`${styles.navBtn} ${styles.navBtnInactive}`}
            aria-label="Strategy"
          >
            {/* Strategy icon placeholder — use inline SVG */}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M3 3v18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="m19 9-5 5-4-4-3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </nav>
      </aside>

      {/* ── Main ── */}
      <div className={styles.main}>
        {/* Header bar */}
        <header className={styles.header}>
          <img
            src={ASSET_BG_DASHBOARD}
            alt=""
            className={styles.headerBg}
            aria-hidden="true"
          />
          <div className={styles.userMenu}>
            <div className={styles.langSelector} aria-label="Language selector">
              <img src={ASSET_FLAG_FR} alt="Flag" className={styles.langFlag} width={20} height={14} />
              <span>EN</span>
              <CaretDownIcon />
            </div>
            <div className={styles.menuDivider} aria-hidden="true" />
            <div className={styles.avatar} aria-label={`User menu — ${user.firstName} ${user.lastName}`}>
              <div className={styles.avatarCircle} aria-hidden="true">
                {user.initials}
              </div>
              <CaretDownIcon />
            </div>
          </div>
        </header>

        {/* Content */}
        <main className={styles.content}>
          {/* Hero card */}
          <section className={styles.heroCard} aria-label="Portfolio overview">
            <img
              src={ASSET_BLUR_CIRCLE_LARGE}
              alt=""
              className={styles.heroBlurCircle}
              aria-hidden="true"
              width={300}
              height={300}
            />

            <div className={styles.heroWelcome}>
              <span className={styles.heroSubtitle}>Welcome,</span>
              <span className={styles.heroName}>{user.firstName}!</span>
            </div>

            {/* View toggle */}
            <div className={styles.viewToggle} role="group" aria-label="View mode">
              <button
                type="button"
                className={`${styles.toggleBtn} ${viewMode === 'grid' ? styles.toggleBtnActive : styles.toggleBtnInactive}`}
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
              >
                <img src={ASSET_ICON_SQUARES_FOUR} alt="" className={styles.toggleIcon} />
              </button>
              <button
                type="button"
                className={`${styles.toggleBtn} ${viewMode === 'list' ? styles.toggleBtnActive : styles.toggleBtnInactive}`}
                onClick={() => setViewMode('list')}
                aria-label="List view"
                aria-pressed={viewMode === 'list'}
              >
                <img src={ASSET_ICON_LIST} alt="" className={styles.toggleIcon} />
              </button>
            </div>

            {/* Stats row */}
            <div className={styles.statsRow} role="list" aria-label="Portfolio statistics">
              {STAT_CARDS.map((card) => (
                <div key={card.label} role="listitem">
                  <StatCard
                    label={card.label}
                    value={card.value}
                    unit={card.unit}
                    iconUrl={card.iconUrl}
                    variant={card.variant}
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Accounts panel */}
          <section className={styles.accountsPanel} aria-label="Trading accounts">
            <img
              src={ASSET_BLUR_CIRCLE_MINI}
              alt=""
              className={styles.accountsBlurCircle}
              aria-hidden="true"
              width={300}
              height={300}
            />
            <div className={styles.emptyCta}>
              <div className={styles.addButton} aria-hidden="true">
                <img src={ASSET_ICON_ADD} alt="" width={36} height={36} />
              </div>
              <p className={styles.addLabel}>Add Metatrader Account</p>
            </div>
          </section>
        </main>

        <div className={styles.footerWrapper}>
          <Footer />
        </div>
      </div>
    </div>
  )
}
