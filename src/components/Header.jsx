import LangSwitch from './LangSwitch'
import styles from './Header.module.css'

export default function Header({ view, onNavigate, t, lang, onLang }) {
  const links = [
    { id: 'wizard', label: t.nav.wizard },
    { id: 'how', label: t.nav.how },
    { id: 'faq', label: t.nav.faq },
    { id: 'contact', label: t.nav.contact },
  ]

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <div className={styles.identity}>
          <button type="button" className={styles.brand} onClick={() => onNavigate('home')}>
            Connectaqtau
          </button>
          <img className={styles.emblem} src="/emblem.jpg" alt="" />
        </div>
        <nav className={styles.nav} aria-label={t.navLabel}>
          {links.map((link) => (
            <button
              key={link.id}
              type="button"
              className={styles.link}
              aria-current={link.id === 'wizard' && view === 'wizard' ? 'page' : undefined}
              onClick={() => onNavigate(link.id)}
            >
              {link.label}
            </button>
          ))}
        </nav>
        <LangSwitch lang={lang} onChange={onLang} label={t.langLabel} />
      </div>
    </header>
  )
}
