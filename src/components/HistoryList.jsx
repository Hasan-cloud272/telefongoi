import { useMemo } from 'react'
import { formatMoney } from '../utils/formatMoney'
import styles from './HistoryList.module.css'

export default function HistoryList({ items, onRemove, copy, locale }) {
  const dateFormat = useMemo(
    () => new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' }),
    [locale],
  )

  if (items.length === 0) {
    return <p className={styles.empty}>{copy.empty}</p>
  }

  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item.id} className={styles.item}>
          <div>
            <p className={styles.name}>
              {item.phoneName} · {item.memory}
            </p>
            <p className={styles.price}>
              {copy.from} {formatMoney(item.min)} {copy.to} {formatMoney(item.max)}
            </p>
            <time className={styles.time} dateTime={item.createdAt}>
              {dateFormat.format(new Date(item.createdAt))}
            </time>
          </div>
          <button
            type="button"
            className={styles.remove}
            onClick={() => onRemove(item.id)}
            aria-label={`${copy.remove} ${item.phoneName}, ${item.memory}`}
          >
            {copy.remove}
          </button>
        </li>
      ))}
    </ul>
  )
}
