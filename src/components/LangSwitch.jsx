import styles from './LangSwitch.module.css'

export default function LangSwitch({ lang, onChange, label }) {
  return (
    <div className={styles.switch} role="group" aria-label={label}>
      <button type="button" aria-pressed={lang === 'kk'} onClick={() => onChange('kk')}>
        Қаз
      </button>
      <button type="button" aria-pressed={lang === 'ru'} onClick={() => onChange('ru')}>
        Рус
      </button>
    </div>
  )
}
