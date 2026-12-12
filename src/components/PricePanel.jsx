import { useEffect, useRef, useState } from 'react'
import { formatMoney } from '../utils/formatMoney'
import styles from './PricePanel.module.css'

function useAnimatedNumber(value) {
  const [display, setDisplay] = useState(value)
  const displayRef = useRef(value)

  useEffect(() => {
    if (value == null) {
      displayRef.current = null
      setDisplay(null)
      return undefined
    }

    const from = displayRef.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (from == null || reduce || from === value) {
      displayRef.current = value
      setDisplay(value)
      return undefined
    }

    const start = performance.now()
    let frame = 0

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / 450)
      const eased = 1 - (1 - progress) ** 3
      const next = Math.round(from + (value - from) * eased)
      displayRef.current = next
      setDisplay(next)
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [value])

  return display
}

export default function PricePanel({ price, detailed = false, copy }) {
  const min = useAnimatedNumber(price?.min ?? null)
  const max = useAnimatedNumber(price?.max ?? null)

  return (
    <section className={styles.panel} aria-label={copy.caption}>
      <p className={styles.live} aria-live="polite">
        {price ? `${copy.live} ${formatMoney(price.min)} ${copy.to} ${formatMoney(price.max)}` : ''}
      </p>
      <p className={styles.caption}>{copy.caption}</p>
      {price && min != null && max != null ? (
        <p className={styles.range} aria-hidden="true">
          {copy.from} {formatMoney(min)} {copy.to} {formatMoney(max)}
        </p>
      ) : (
        <p className={styles.empty}>{copy.empty}</p>
      )}
      {detailed && price && (
        <div className={styles.details}>
          <p className={styles.line}>
            <span>{copy.base}</span>
            <span>{formatMoney(price.basePrice)}</span>
          </p>
          {(price.deductions ?? []).map((item) => (
            <p key={item.id} className={styles.line}>
              <span>{item.label}</span>
              <span className={styles.deduction}>− {formatMoney(item.amount)}</span>
            </p>
          ))}
          <p className={styles.note}>{copy.note}</p>
        </div>
      )}
    </section>
  )
}
