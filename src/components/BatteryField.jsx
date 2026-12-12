import { useRef, useState } from 'react'
import styles from './BatteryField.module.css'

export default function BatteryField({ value, onChange, copy }) {
  const [editing, setEditing] = useState(false)
  const [text, setText] = useState(String(value))
  const skipCommit = useRef(false)

  function commit(raw) {
    const digits = String(raw).replace(/\D/g, '')
    if (!digits) {
      setText(String(value))
      setEditing(false)
      return
    }
    const next = Math.min(100, Math.max(50, Number(digits)))
    onChange(next)
    setText(String(next))
    setEditing(false)
  }

  return (
    <div className={styles.box}>
      <div className={styles.head}>
        {editing ? (
          <input
            className={styles.input}
            type="text"
            inputMode="numeric"
            aria-label={copy.edit}
            value={text}
            autoFocus
            onChange={(event) => setText(event.target.value.replace(/\D/g, '').slice(0, 3))}
            onBlur={(event) => {
              if (skipCommit.current) {
                skipCommit.current = false
                return
              }
              commit(event.currentTarget.value)
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter') event.currentTarget.blur()
              if (event.key === 'Escape') {
                skipCommit.current = true
                setText(String(value))
                setEditing(false)
              }
            }}
          />
        ) : (
          <button
            type="button"
            className={styles.percent}
            aria-label={copy.edit}
            onClick={() => {
              setText(String(value))
              setEditing(true)
            }}
          >
            {value}%
          </button>
        )}
        <span className={styles.range}>{copy.range}</span>
      </div>
      <input
        className={styles.slider}
        type="range"
        min={50}
        max={100}
        value={value}
        aria-label={copy.label}
        aria-valuemin={50}
        aria-valuemax={100}
        aria-valuenow={value}
        aria-valuetext={`${value}%`}
        onChange={(event) => onChange(Number(event.target.value))}
      />
      <p className={styles.hint}>{copy.hint}</p>
    </div>
  )
}
