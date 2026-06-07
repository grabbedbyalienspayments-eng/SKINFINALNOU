const KEY = 'skincare_log'

function getLog() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}')
  } catch {
    return {}
  }
}

function saveLog(log) {
  localStorage.setItem(KEY, JSON.stringify(log))
}

export function getDateKey(date) {
  return date.toISOString().slice(0, 10)
}

export function getDayLog(dateKey) {
  const log = getLog()
  return log[dateKey] || { am: {}, pm: {} }
}

export function toggleStep(dateKey, period, stepId) {
  const log = getLog()
  if (!log[dateKey]) log[dateKey] = { am: {}, pm: {} }
  if (!log[dateKey][period]) log[dateKey][period] = {}
  log[dateKey][period][stepId] = !log[dateKey][period][stepId]
  saveLog(log)
  return log[dateKey]
}

export function getHistory(daysBack = 30) {
  const log = getLog()
  const result = []
  const today = new Date()
  for (let i = 0; i < daysBack; i++) {
    const d = new Date(today)
    d.setDate(today.getDate() - i)
    const key = getDateKey(d)
    if (log[key]) {
      result.push({ dateKey: key, date: d, log: log[key] })
    }
  }
  return result
}

export function getStreak() {
  const log = getLog()
  const today = new Date()
  let streak = 0
  for (let i = 0; i < 365; i++) {
    const d = new Date(today)
    d.setDate(today.getDate() - i)
    const key = getDateKey(d)
    const dayLog = log[key]
    if (!dayLog) break
    const amDone = Object.values(dayLog.am || {}).some(Boolean)
    const pmDone = Object.values(dayLog.pm || {}).some(Boolean)
    if (amDone || pmDone) streak++
    else break
  }
  return streak
}
