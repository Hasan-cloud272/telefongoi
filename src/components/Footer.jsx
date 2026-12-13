import styles from './Footer.module.css'

const PHONE = '+7 777 777 77 77'

export default function Footer({ onNavigate, t }) {
  const links = [
    ['wizard', t.nav.wizard],
    ['how', t.nav.how],
    ['faq', t.nav.faq],
    ['contact', t.nav.contact],
    ['history', t.nav.history],
  ]

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <p className={styles.brand}>Connectaqtau</p>
          <p className={styles.text}>{t.footerAbout}</p>
        </div>
        <div>
          <p className={styles.title}>{t.footerSections}</p>
          <ul className={styles.links}>
            {links.map(([id, label]) => (
              <li key={id}>
                <button type="button" onClick={() => onNavigate(id)}>
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className={styles.title}>{t.footerContacts}</p>
          <ul className={styles.contacts}>
            <li>
              <span>{t.address}</span>
              {t.addressLine}
            </li>
            <li>
              <span>{t.phone}</span>
              <a href="tel:+77777777777">{PHONE}</a>
            </li>
            <li>
              <span>{t.hoursLabel}</span>
              {t.hours}
            </li>
          </ul>
        </div>
      </div>
      <p className={styles.copy}>{t.footerCopy}</p>
    </footer>
  )
}
