const STORAGE_KEY = 'len-valuations'

export function readHistory() {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return []

  try {
    const data = JSON.parse(raw)
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

function persist(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch {
    // Если хранилище недоступно, список остаётся в памяти на время сессии.
  }
  return items
}

export function saveHistory(entry) {
  return persist([entry, ...readHistory()])
}

export function removeHistory(id) {
  return persist(readHistory().filter((item) => item.id !== id))
}
