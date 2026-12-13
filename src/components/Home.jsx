import { formatMoney } from '../utils/formatMoney'
import styles from './Home.module.css'

const PHONE = '+7 777 777 77 77'

export default function Home({ example, onStart, onNavigate, t }) {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.phones} aria-hidden="true">
          <img className={styles.phoneApple} src="/phones/apple.png?v=2" alt="" />
          <img className={styles.phoneSamsung} src="/phones/samsung.png?v=2" alt="" />
          <img className={styles.phoneHuawei} src="/phones/huawei.png?v=2" alt="" />
        </div>
        <div className={styles.heroInner}>
          <div>
            <p className={styles.word}>Connectaqtau</p>
            <h1 className={styles.title}>{t.hero.title}</h1>
            <p className={styles.lead}>{t.hero.lead}</p>
            <p className={styles.text}>{t.hero.text}</p>
            <div className={styles.actions}>
              <button type="button" className={styles.primary} onClick={onStart}>
                {t.hero.start}
              </button>
              <button type="button" className={styles.secondary} onClick={() => onNavigate('how')}>
                {t.hero.how}
              </button>
            </div>
          </div>
          {example && (
            <article className={styles.card}>
              <p className={styles.eyebrow}>{t.hero.example}</p>
              <h2 className={styles.model}>
                {example.brand} {example.name}
              </h2>
              <p className={styles.memory}>{example.memory}</p>
              <p className={styles.price}>
                {t.price.base} {formatMoney(example.basePrice)}
              </p>
              <p className={styles.note}>{t.hero.note}</p>
            </article>
          )}
        </div>
      </section>

      <section id="how" className={styles.section}>
        <div className={styles.sectionInner}>
          <h2>{t.howTitle}</h2>
          <p className={styles.sectionLead}>{t.howLead}</p>
          <ol className={styles.steps}>
            {t.how.map((step, index) => (
              <li key={step.title}>
                <span>{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="faq" className={styles.section}>
        <div className={styles.narrow}>
          <h2>{t.faqTitle}</h2>
          <div className={styles.questions}>
            {t.faq.map((item) => (
              <details key={item.q} className={styles.question}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className={styles.section}>
        <div className={styles.contact}>
          <div>
            <h2>{t.contactTitle}</h2>
            <p className={styles.sectionLead}>{t.contactLead}</p>
            <dl className={styles.facts}>
              <div>
                <dt>{t.address}</dt>
                <dd>{t.addressLine}</dd>
              </div>
              <div>
                <dt>{t.phone}</dt>
                <dd>
                  <a href="tel:+77777777777">{PHONE}</a>
                </dd>
              </div>
              <div>
                <dt>{t.hoursLabel}</dt>
                <dd>{t.hours}</dd>
              </div>
            </dl>
            <button type="button" className={styles.primary} onClick={onStart}>
              {t.hero.start}
            </button>
          </div>
          <aside className={styles.place} aria-label={t.placeLabel}>
            <p className={styles.placeLabel}>{t.placeLabel}</p>
            <p className={styles.placeAddress}>{t.addressLine}</p>
            <p>{t.placeText}</p>
            <a className={styles.placePhone} href="tel:+77777777777">
              {PHONE}
            </a>
          </aside>
        </div>
      </section>
    </>
  )
}
