import { useState } from 'react'
import Footer from './components/Footer'
import Header from './components/Header'
import HistoryList from './components/HistoryList'
import Home from './components/Home'
import Wizard from './components/Wizard'
import { useHistory } from './hooks/useHistory'
import { useLocale } from './hooks/useLocale'
import { useValuation } from './hooks/useValuation'
import styles from './App.module.css'

export default function App() {
  const valuation = useValuation()
  const history = useHistory()
  const { lang, setLang, t, locale } = useLocale()
  const [view, setView] = useState('home')

  const first = valuation.brands[0]
  const sample = first?.models.find((item) => item.id === 'iphone-15') ?? first?.models[0]
  const sampleMemory = sample?.memories[0]
  const example = sample && sampleMemory
    ? { brand: first.brand, name: sample.name, memory: sampleMemory.size, basePrice: sampleMemory.basePrice }
    : null

  function navigate(target) {
    if (target === 'wizard' || target === 'history') {
      setView(target)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    setView('home')
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        if (target === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' })
          return
        }
        document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    })
  }

  return (
    <div className={styles.app}>
      <div className={styles.wash} aria-hidden="true">
        <span className={`${styles.blob} ${styles.blobA}`} />
        <span className={`${styles.blob} ${styles.blobB}`} />
        <span className={`${styles.blob} ${styles.blobC}`} />
      </div>
      <Header view={view} onNavigate={navigate} t={t} lang={lang} onLang={setLang} />
      {view === 'home' && (
        <Home example={example} onStart={() => navigate('wizard')} onNavigate={navigate} t={t} />
      )}
      {view === 'wizard' && (
        <main className={styles.main}>
          <Wizard valuation={valuation} history={history} t={t} />
        </main>
      )}
      {view === 'history' && (
        <main className={styles.main}>
          <section className={styles.history}>
            <h1 className={styles.historyTitle}>{t.historyTitle}</h1>
            <HistoryList
              items={history.items}
              onRemove={history.remove}
              locale={locale}
              copy={{ empty: t.historyEmpty, from: t.price.from, to: t.price.to, remove: t.remove }}
            />
          </section>
        </main>
      )}
      <Footer onNavigate={navigate} t={t} />
    </div>
  )
}
