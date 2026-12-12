import { useEffect, useRef, useState } from 'react'
import { colors, countries, photoSlots, questionsOf } from '../data/questions'
import BatteryField from './BatteryField'
import OptionGroup from './OptionGroup'
import PricePanel from './PricePanel'
import ProgressBar from './ProgressBar'
import styles from './Wizard.module.css'

const GROUP_IDS = ['function', 'look', 'battery', 'kit']
const LAST = 6

function labeledPrice(price, t) {
  if (!price) return null
  const names = {
    battery: t.battery.label,
    year: t.fields.year,
    country: t.fields.country,
  }
  return {
    ...price,
    deductions: price.deductions.map((item) => ({
      ...item,
      label: names[item.id] ?? t.q[item.id] ?? item.id,
    })),
  }
}

function nationalDigits(value) {
  const raw = String(value)
  let digits = raw.replace(/\D/g, '')
  if (digits.startsWith('7') && (raw.includes('+') || digits.length > 10)) digits = digits.slice(1)
  return digits.slice(0, 10)
}

function formatPhone(value) {
  const digits = nationalDigits(value)
  if (!digits) return ''
  let text = '+7 ' + digits.slice(0, 3)
  if (digits.length > 3) text += ' ' + digits.slice(3, 6)
  if (digits.length > 6) text += ' ' + digits.slice(6, 8)
  if (digits.length > 8) text += ' ' + digits.slice(8, 10)
  return text
}

function optionsOf(question, t) {
  return question.options.map((option) => ({ id: option.id, label: t.opt[option.id] }))
}

export default function Wizard({ valuation, history, t }) {
  const {
    brands,
    brandEntry,
    model,
    years,
    draft,
    phone,
    price,
    step,
    setStep,
    chooseBrand,
    chooseModel,
    chooseMemory,
    chooseYear,
    chooseColor,
    chooseCountry,
    chooseAnswer,
    setBattery,
    reset,
  } = valuation

  const titleRef = useRef(null)
  const [errors, setErrors] = useState([])
  const [photos, setPhotos] = useState({})
  const [saved, setSaved] = useState(false)
  const [lead, setLead] = useState({
    name: '',
    phone: '',
    city: '',
    channel: 'call',
    comment: '',
    agree: false,
  })
  const [leadErrors, setLeadErrors] = useState([])
  const [sent, setSent] = useState(false)

  const photosRef = useRef(photos)
  photosRef.current = photos

  useEffect(() => {
    titleRef.current?.focus()
    setErrors([])
  }, [step])

  useEffect(() => {
    setSaved(false)
  }, [draft])

  useEffect(() => {
    return () => {
      Object.values(photosRef.current).forEach((photo) => URL.revokeObjectURL(photo.url))
    }
  }, [])

  function validate() {
    const next = []
    if (step === 0) {
      if (!draft.brand) next.push(t.errors.brand)
      if (!draft.modelId) next.push(t.errors.model)
      if (!draft.memory) next.push(t.errors.memory)
      if (!draft.year) next.push(t.errors.year)
      if (!draft.color) next.push(t.errors.color)
      if (!draft.country) next.push(t.errors.country)
    }
    if (step >= 1 && step <= 4) {
      questionsOf(GROUP_IDS[step - 1]).forEach((question) => {
        if (!draft.checks[question.id]) next.push(`${t.errors.need}: ${t.q[question.id]}`)
      })
    }
    setErrors(next)
    return next.length === 0
  }

  function goNext() {
    if (!validate()) return
    setStep(Math.min(LAST, step + 1))
  }

  function onPhoto(id, file) {
    setPhotos((current) => {
      if (current[id]) URL.revokeObjectURL(current[id].url)
      const next = { ...current }
      if (!file) delete next[id]
      else next[id] = { url: URL.createObjectURL(file) }
      return next
    })
  }

  function saveEstimate(contact) {
    if (!phone || !price) return
    history.add({
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      phoneName: `${phone.brand} ${phone.name}`,
      memory: phone.memory,
      min: price.min,
      max: price.max,
      deductions: price.deductions,
      contact: contact ?? null,
    })
  }

  function submitLead(event) {
    event.preventDefault()
    const next = []
    if (!lead.name.trim()) next.push(t.errors.name)
    if (nationalDigits(lead.phone).length !== 10) next.push(t.errors.phone)
    if (!lead.city.trim()) next.push(t.errors.city)
    if (!lead.agree) next.push(t.errors.agree)
    setLeadErrors(next)
    if (next.length) return
    saveEstimate({
      name: lead.name.trim(),
      phone: lead.phone.trim(),
      city: lead.city.trim(),
      channel: lead.channel,
      comment: lead.comment.trim(),
    })
    setSent(true)
  }

  const copy = t.steps[step]
  const showDeviceRest = Boolean(model)

  return (
    <div className={styles.wizard}>
      <h1 className={styles.pageTitle}>{t.wizardTitle}</h1>
      <ProgressBar
        step={Math.min(step, 5)}
        total={6}
        label={copy.title}
        valueText={`${copy.title}, ${t.stepOf} ${Math.min(step, 5) + 1} / 6`}
      />
      <PricePanel price={labeledPrice(price, t)} detailed={step === LAST} copy={t.price} />
      {step === LAST && draft.battery < 80 && <p className={styles.warn}>{t.battery.low}</p>}

      <section className={`${styles.card} ${styles.step}`}>
        <h2 ref={titleRef} className={styles.stepTitle} tabIndex={-1}>
          {copy.title}
        </h2>
        <p className={styles.hint}>{copy.hint}</p>

        {step === 0 && (
          <>
            <OptionGroup
              name="brand"
              label={t.fields.brand}
              value={draft.brand}
              onChange={chooseBrand}
              options={brands.map((item) => ({ id: item.brand, label: item.brand }))}
            />
            {brandEntry ? (
              <OptionGroup
                name="model"
                label={t.fields.model}
                value={draft.modelId}
                onChange={chooseModel}
                options={brandEntry.models.map((item) => ({ id: item.id, label: item.name }))}
              />
            ) : (
              <p className={styles.hint}>{t.pickBrand}</p>
            )}
            {showDeviceRest && (
              <>
                <OptionGroup
                  name="memory"
                  label={t.fields.memory}
                  value={draft.memory}
                  onChange={chooseMemory}
                  options={model.memories.map((item) => ({ id: item.size, label: item.size }))}
                />
                <OptionGroup
                  name="year"
                  label={t.fields.year}
                  value={draft.year}
                  onChange={chooseYear}
                  options={years.map((year) => ({ id: String(year), label: String(year) }))}
                />
                <OptionGroup
                  name="color"
                  label={t.fields.color}
                  value={draft.color}
                  onChange={chooseColor}
                  options={colors.map((id) => ({ id, label: t.opt[id] }))}
                />
                <OptionGroup
                  name="country"
                  label={t.fields.country}
                  value={draft.country}
                  onChange={chooseCountry}
                  options={countries.map((id) => ({ id, label: t.opt[id] }))}
                />
              </>
            )}
            {brandEntry && !model && <p className={styles.hint}>{t.pickModel}</p>}
          </>
        )}

        {step >= 1 && step <= 4 && (
          <>
            {step === 3 && <BatteryField value={draft.battery} onChange={setBattery} copy={t.battery} />}
            {questionsOf(GROUP_IDS[step - 1]).map((question) => (
              <OptionGroup
                key={question.id}
                name={question.id}
                label={t.q[question.id]}
                value={draft.checks[question.id] ?? ''}
                onChange={(optionId) => chooseAnswer(question.id, optionId)}
                options={optionsOf(question, t)}
              />
            ))}
          </>
        )}

        {step === 5 && (
          <div className={styles.photos}>
            {photoSlots.map((id) => (
              <div key={id} className={styles.slot}>
                <span className={styles.slotTitle}>{t.photos[id]}</span>
                {photos[id] ? (
                  <>
                    <img src={photos[id].url} alt="" />
                    <button type="button" className={styles.textButton} onClick={() => onPhoto(id, null)}>
                      {t.photos.remove}
                    </button>
                  </>
                ) : (
                  <label className={styles.upload}>
                    {t.photos.add}
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={(event) => onPhoto(id, event.target.files?.[0] ?? null)}
                    />
                  </label>
                )}
              </div>
            ))}
          </div>
        )}

        {step === LAST && phone && (
          <>
            <dl className={styles.summary}>
              <div>
                <dt>{t.modelLine}</dt>
                <dd>
                  {phone.brand} {phone.name} · {phone.memory}
                </dd>
              </div>
              <div>
                <dt>{t.fields.year}</dt>
                <dd>{draft.year}</dd>
              </div>
              <div>
                <dt>{t.fields.color}</dt>
                <dd>{t.opt[draft.color]}</dd>
              </div>
              <div>
                <dt>{t.fields.country}</dt>
                <dd>{t.opt[draft.country]}</dd>
              </div>
              <div>
                <dt>{t.battery.label}</dt>
                <dd>{draft.battery}%</dd>
              </div>
            </dl>

            <form className={styles.form} onSubmit={submitLead}>
              <h3>{t.lead.title}</h3>
              <p className={styles.hint}>{t.lead.text}</p>
              <label>
                {t.lead.name}
                <input
                  value={lead.name}
                  autoComplete="name"
                  onChange={(event) => setLead({ ...lead, name: event.target.value })}
                />
              </label>
              <label>
                {t.lead.phone}
                <input
                  value={lead.phone}
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  placeholder={t.lead.phonePlaceholder}
                  onChange={(event) => setLead({ ...lead, phone: formatPhone(event.target.value) })}
                />
              </label>
              <label>
                {t.lead.city}
                <input
                  value={lead.city}
                  autoComplete="address-level2"
                  placeholder={t.lead.cityPlaceholder}
                  onChange={(event) => setLead({ ...lead, city: event.target.value })}
                />
              </label>
              <fieldset>
                <legend>{t.lead.channel}</legend>
                <div className={styles.channels}>
                  {['call', 'whatsapp', 'telegram'].map((id) => (
                    <label key={id}>
                      <input
                        type="radio"
                        name="channel"
                        checked={lead.channel === id}
                        onChange={() => setLead({ ...lead, channel: id })}
                      />
                      {t.lead[id]}
                    </label>
                  ))}
                </div>
              </fieldset>
              <label>
                {t.lead.comment}
                <textarea
                  rows={3}
                  value={lead.comment}
                  onChange={(event) => setLead({ ...lead, comment: event.target.value })}
                />
              </label>
              <label className={styles.agree}>
                <input
                  type="checkbox"
                  checked={lead.agree}
                  onChange={(event) => setLead({ ...lead, agree: event.target.checked })}
                />
                {t.lead.agree}
              </label>
              {leadErrors.length > 0 && (
                <div className={styles.errors} role="alert">
                  <ul>
                    {leadErrors.map((error) => (
                      <li key={error}>{error}</li>
                    ))}
                  </ul>
                </div>
              )}
              {sent && <p className={styles.sent}>{t.lead.sent}</p>}
              <button type="submit" className={styles.primary} disabled={sent}>
                {t.lead.send}
              </button>
            </form>
          </>
        )}

        {errors.length > 0 && (
          <div className={styles.errors} role="alert">
            <ul>
              {errors.map((error) => (
                <li key={error}>{error}</li>
              ))}
            </ul>
          </div>
        )}

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.secondary}
            disabled={step === 0}
            onClick={() => setStep(step - 1)}
          >
            {t.back}
          </button>
          {step < LAST ? (
            <button type="button" className={styles.primary} onClick={goNext}>
              {step === 5 ? t.showPrice : t.next}
            </button>
          ) : (
            <div className={styles.resultActions}>
              <button
                type="button"
                className={styles.secondary}
                disabled={saved}
                onClick={() => {
                  saveEstimate()
                  setSaved(true)
                }}
              >
                {saved ? t.saved : t.save}
              </button>
              <button
                type="button"
                className={styles.secondary}
                onClick={() => {
                  Object.values(photos).forEach((photo) => URL.revokeObjectURL(photo.url))
                  setPhotos({})
                  setLead({ name: '', phone: '', city: '', channel: 'call', comment: '', agree: false })
                  setLeadErrors([])
                  setSent(false)
                  setSaved(false)
                  reset()
                }}
              >
                {t.fresh}
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
