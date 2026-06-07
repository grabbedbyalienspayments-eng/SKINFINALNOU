import React, { useRef, useState } from 'react'
import { getHistory } from './storage.js'
import { ROUTINES, DAYS } from './routines.js'

function countSteps(routine, log) {
  const amTotal = routine.am.length
  const pmTotal = routine.pm.length
  const amDone = Object.values(log.am || {}).filter(Boolean).length
  const pmDone = Object.values(log.pm || {}).filter(Boolean).length
  return { total: amTotal + pmTotal, done: amDone + pmDone }
}

function exportData() {
  const raw = localStorage.getItem('skincare_log') || '{}'
  const blob = new Blob([raw], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `skincare-backup-${new Date().toISOString().slice(0,10)}.json`
  a.click()
  URL.revokeObjectURL(url)
}

function importData(file, onDone) {
  const reader = new FileReader()
  reader.onload = (e) => {
    try {
      const parsed = JSON.parse(e.target.result)
      // merge: nu suprascrie ce există deja, adaugă ce lipsește
      const existing = JSON.parse(localStorage.getItem('skincare_log') || '{}')
      const merged = { ...parsed, ...existing }
      localStorage.setItem('skincare_log', JSON.stringify(merged))
      onDone(true, Object.keys(parsed).length)
    } catch {
      onDone(false, 0)
    }
  }
  reader.readAsText(file)
}

export default function History({ onClose }) {
  const history = getHistory(30)
  const fileRef = useRef()
  const [importMsg, setImportMsg] = useState(null)

  function handleImport(e) {
    const file = e.target.files[0]
    if (!file) return
    importData(file, (ok, count) => {
      if (ok) {
        setImportMsg(`✓ ${count} zile importate! Reîncarcă pagina.`)
      } else {
        setImportMsg('✗ Fișier invalid.')
      }
    })
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(42,31,20,0.4)',
      zIndex: 100, display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: 'var(--surface)', borderRadius: '20px 20px 0 0',
        width: '100%', maxWidth: 600, maxHeight: '85vh', overflowY: 'auto',
        padding: '24px 20px 40px',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h2 style={{ fontSize: 22 }}>Istoric</h2>
          <button onClick={onClose} style={{
            width: 32, height: 32, borderRadius: '50%',
            background: 'var(--surface-alt)', fontSize: 18, color: 'var(--text-muted)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>×</button>
        </div>

        {/* Export/Import section */}
        <div style={{
          background: 'var(--surface-alt)', borderRadius: 12,
          padding: '14px 16px', marginBottom: 20,
          border: '1px solid var(--border)',
        }}>
          <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 10, color: 'var(--text)' }}>
            📦 Backup date
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              onClick={exportData}
              style={{
                flex: 1, padding: '9px 0', borderRadius: 8,
                background: 'var(--warm)', color: 'white',
                fontSize: 13, fontWeight: 500, cursor: 'pointer',
              }}
            >
              ↓ Export JSON
            </button>
            <button
              onClick={() => fileRef.current.click()}
              style={{
                flex: 1, padding: '9px 0', borderRadius: 8,
                background: 'var(--pm)', color: 'white',
                fontSize: 13, fontWeight: 500, cursor: 'pointer',
              }}
            >
              ↑ Import JSON
            </button>
          </div>
          <input ref={fileRef} type="file" accept=".json" style={{ display: 'none' }} onChange={handleImport} />
          {importMsg && (
            <div style={{
              marginTop: 10, fontSize: 13,
              color: importMsg.startsWith('✓') ? 'var(--success)' : '#c0392b',
              fontWeight: 500,
            }}>{importMsg}</div>
          )}
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 8, lineHeight: 1.5 }}>
            Dacă ai schimbat linkul Vercel, exportă din vechiul link și importă aici. Datele se combină, nu se pierd.
          </div>
        </div>

        {/* History list */}
        {history.length === 0 && (
          <p style={{ color: 'var(--text-muted)', fontSize: 14, textAlign: 'center', padding: '40px 0' }}>
            Nu există date încă. Începe azi sau importă backup-ul!
          </p>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {history.map(({ dateKey, date, log }) => {
            const dow = date.getDay()
            const routine = ROUTINES[dow]
            const stats = countSteps(routine, log)
            const pct = stats.total ? Math.round((stats.done / stats.total) * 100) : 0
            const dateLabel = date.toLocaleDateString('ro-RO', { weekday: 'long', day: 'numeric', month: 'long' })

            return (
              <div key={dateKey} style={{
                background: 'var(--cream)', borderRadius: 'var(--radius)',
                padding: '14px 16px', border: '1px solid var(--border)',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 500 }}>{dateLabel}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                      {stats.done}/{stats.total} pași completați
                    </div>
                  </div>
                  <div style={{
                    fontSize: 15, fontWeight: 500,
                    color: pct === 100 ? 'var(--success)' : pct > 50 ? 'var(--warm-dark)' : 'var(--text-muted)',
                  }}>{pct}%</div>
                </div>
                <div style={{ height: 4, borderRadius: 4, background: 'var(--surface-alt)', marginTop: 10, overflow: 'hidden' }}>
                  <div style={{
                    width: `${pct}%`, height: '100%',
                    background: pct === 100 ? 'var(--success)' : 'var(--warm)',
                    borderRadius: 4,
                  }} />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
