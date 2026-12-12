import { useMemo, useState } from 'react'
import { conditions } from '../data/conditions'
import { CURRENT_YEAR } from '../data/questions'
import { getPhones } from '../services/phones'
import { calculatePrice } from '../utils/calculatePrice'

const emptyDraft = {
  brand: '',
  modelId: '',
  memory: '',
  year: '',
  color: '',
  country: '',
  checks: {},
  battery: 85,
}

export function useValuation() {
  const brands = getPhones()
  const [draft, setDraft] = useState(emptyDraft)
  const [step, setStep] = useState(0)

  const brandEntry = brands.find((item) => item.brand === draft.brand) ?? null
  const model = brandEntry?.models.find((item) => item.id === draft.modelId) ?? null
  const memory = model?.memories.find((item) => item.size === draft.memory) ?? null
  const years = model
    ? Array.from({ length: CURRENT_YEAR - model.releaseYear + 1 }, (_, index) => model.releaseYear + index)
    : []

  const phone = useMemo(() => {
    if (!brandEntry || !model || !memory) return null
    return {
      id: model.id,
      brand: brandEntry.brand,
      name: model.name,
      memory: memory.size,
      basePrice: memory.basePrice,
      releaseYear: model.releaseYear,
      year: draft.year ? Number(draft.year) : null,
    }
  }, [brandEntry, model, memory, draft.year])

  const price = useMemo(
    () =>
      calculatePrice({
        phone,
        answers: {
          ...draft.checks,
          battery: String(draft.battery),
          year: draft.year,
          color: draft.color,
          country: draft.country,
        },
        conditions,
      }),
    [phone, draft],
  )

  function chooseBrand(brand) {
    setDraft((current) => ({ ...current, brand, modelId: '', memory: '', year: '' }))
  }

  function chooseModel(modelId) {
    setDraft((current) => ({ ...current, modelId, memory: '', year: '' }))
  }

  function patch(key, value) {
    setDraft((current) => ({ ...current, [key]: value }))
  }

  function chooseAnswer(id, optionId) {
    setDraft((current) => ({ ...current, checks: { ...current.checks, [id]: optionId } }))
  }

  function setBattery(value) {
    const next = Math.min(100, Math.max(50, Number(value)))
    if (Number.isNaN(next)) return
    patch('battery', next)
  }

  function reset() {
    setDraft(emptyDraft)
    setStep(0)
  }

  return {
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
    chooseMemory: (value) => patch('memory', value),
    chooseYear: (value) => patch('year', value),
    chooseColor: (value) => patch('color', value),
    chooseCountry: (value) => patch('country', value),
    chooseAnswer,
    setBattery,
    reset,
  }
}
