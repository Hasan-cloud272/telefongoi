import { useEffect, useState } from 'react'
import { translations } from '../i18n'

const KEY = 'len-lang'

function readLang() {
  try {
    return localStorage.getItem(KEY) === 'ru' ? 'ru' : 'kk'
  } catch {
    return 'kk'
  }
}

export function useLocale() {
  const [lang, setLang] = useState(readLang)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(KEY, lang)
    } catch {
      /* приватный режим */
    }
  }, [lang])

  return {
    lang,
    setLang,
    t: translations[lang],
    locale: lang === 'kk' ? 'kk-KZ' : 'ru-RU',
  }
}
