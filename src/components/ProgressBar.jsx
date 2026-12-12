import styles from './ProgressBar.module.css'

export default function ProgressBar({ step, total, label, valueText }) {
  const current = step + 1

  return (
    <div className={styles.wrap}>
      <div className={styles.row}>
        <span id="valuation-progress-label">{label}</span>
        <span>
          {current} / {total}
        </span>
      </div>
      <div
        className={styles.track}
        role="progressbar"
        aria-labelledby="valuation-progress-label"
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={current}
        aria-valuetext={valueText ?? `${label}, ${current} / ${total}`}
      >
        <span className={styles.fill} style={{ width: `${(current / total) * 100}%` }} />
      </div>
    </div>
  )
}
