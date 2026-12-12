import { CURRENT_YEAR } from '../data/questions'

/**
 * Считает предварительную цену выкупа от базовой цены модели.
 * Коэффициенты ответов лежат в src/data/questions.js.
 * Итог — диапазон: max после вычетов, min примерно на 8% ниже.
 *
 * @param {object} input
 * @param {{ basePrice: number } | null} input.phone
 * @param {Record<string, string>} input.answers
 * @param {Array<{ id: string, questions: Array<{ id: string, options: Array<{ id: string, coefficient: number }> }> }>} input.conditions
 * @returns {{ min: number, max: number, basePrice: number, deductions: Array<{ id: string, amount: number }> } | null}
 */
export function calculatePrice({ phone, answers, conditions }) {
  if (!phone) return null

  const floor = roundMoney(phone.basePrice * 0.15)
  const deductions = []
  let value = phone.basePrice

  function apply(id, coefficient) {
    if (!(coefficient < 1) || value <= floor) return
    const next = Math.max(floor, roundMoney(value * coefficient))
    const amount = value - next
    if (amount > 0) deductions.push({ id, amount })
    value = next
  }

  function applyGroup(questions) {
    const picked = questions.map((question) => ({
      id: question.id,
      coefficient: coefficientOf(question, answers),
    }))
    const factor = geometricMean(picked.map((item) => item.coefficient))
    const next = Math.max(floor, roundMoney(value * factor))
    const drop = value - next
    value = next
    if (drop <= 0) return

    const weights = picked.filter((item) => item.coefficient < 1)
    const sum = weights.reduce((total, item) => total + (1 - item.coefficient), 0)
    let left = drop
    weights.forEach((item, index) => {
      const amount = index === weights.length - 1 ? left : Math.min(left, roundMoney((drop * (1 - item.coefficient)) / sum))
      left -= amount
      if (amount > 0) deductions.push({ id: item.id, amount })
    })
  }

  for (const group of conditions) {
    if (group.id === 'battery') {
      apply('battery', batteryCoefficient(answers.battery))
    }
    applyGroup(group.questions)
  }

  const bought = Number(answers.year)
  if (bought) {
    const age = Math.max(0, CURRENT_YEAR - bought)
    apply('year', Math.max(0.72, 1 - age * 0.035))
  }

  if (answers.country && answers.country !== 'kz') apply('country', 0.95)

  const max = value
  const min = Math.min(max, Math.max(floor, roundMoney(max * 0.92)))

  return {
    min,
    max,
    basePrice: phone.basePrice,
    deductions,
  }
}

function coefficientOf(question, answers) {
  const selected = answers?.[question.id]
  if (!selected) return 1
  return question.options.find((option) => option.id === selected)?.coefficient ?? 1
}

function geometricMean(coefficients) {
  const total = coefficients.reduce((sum, coefficient) => sum + Math.log(coefficient), 0)
  return Math.exp(total / coefficients.length)
}

function batteryCoefficient(raw) {
  const level = Number(raw)
  if (!level) return 1
  const clamped = Math.min(100, Math.max(50, level))
  return 0.75 + ((clamped - 50) / 50) * 0.25
}

function roundMoney(amount) {
  return Math.round(amount / 100) * 100
}
