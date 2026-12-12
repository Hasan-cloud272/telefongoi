import { useCallback, useState } from 'react'
import { readHistory, removeHistory, saveHistory } from '../services/history'

export function useHistory() {
  const [items, setItems] = useState(() => readHistory())

  const add = useCallback((entry) => {
    setItems(saveHistory(entry))
  }, [])

  const remove = useCallback((id) => {
    setItems(removeHistory(id))
  }, [])

  return { items, add, remove }
}
