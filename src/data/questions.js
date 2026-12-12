const yesNo = [
  { id: 'yes', coefficient: 1 },
  { id: 'no', coefficient: 0.9 },
]

const yesNoBad = [
  { id: 'yes', coefficient: 0.75 },
  { id: 'no', coefficient: 1 },
]

const tri = [
  { id: 'yes', coefficient: 1 },
  { id: 'partial', coefficient: 0.85 },
  { id: 'no', coefficient: 0.55 },
]

const wear = [
  { id: 'new', coefficient: 1 },
  { id: 'good', coefficient: 0.97 },
  { id: 'light', coefficient: 0.92 },
  { id: 'heavy', coefficient: 0.8 },
  { id: 'crack', coefficient: 0.65 },
  { id: 'broken', coefficient: 0.45 },
]

export const CURRENT_YEAR = 2026

export const colors = ['black', 'white', 'blue', 'red', 'green', 'gold', 'silver', 'gray', 'purple', 'other']

export const countries = ['kz', 'us', 'ae', 'tr', 'cn', 'ru', 'other']

export const photoSlots = ['front', 'back', 'screen', 'camera', 'sides', 'kit']

export const questionGroups = [
  {
    id: 'function',
    questions: ['power', 'works', 'touch', 'cameras', 'audio', 'wireless', 'port', 'biometrics'].map((id) => ({
      id,
      options: tri,
    })),
  },
  {
    id: 'look',
    questions: [
      ...['screen', 'body', 'back', 'glass'].map((id) => ({ id, options: wear })),
      ...['bent', 'water', 'spots', 'pixels'].map((id) => ({ id, options: yesNoBad })),
    ],
  },
  {
    id: 'battery',
    questions: ['batteryReplaced', 'screenReplaced', 'repaired', 'unofficial', 'shutsOff'].map((id) => ({
      id,
      options: yesNoBad,
    })),
  },
  {
    id: 'kit',
    questions: [
      ...['box', 'charger', 'receipt', 'warranty', 'account', 'imei'].map((id) => ({ id, options: yesNo })),
      { id: 'pledge', options: yesNoBad },
    ],
  },
]

export function questionsOf(groupId) {
  return questionGroups.find((group) => group.id === groupId)?.questions ?? []
}
