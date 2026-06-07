import React from 'react'

export default function StepList({ steps, done, onToggle, period }) {
  const color = period === 'am' ? 'var(--am)' : 'var(--pm)'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
      {steps.map((step, i) => {
        const isDone = !!done[step.id]
        return (
          <button
            key={step.id}
            onClick={() => onToggle(step.id)}
            style={{
              display: 'flex', alignItems: 'flex-start', gap: 12,
              padding: '12px 0',
              borderBottom: i < steps.length - 1 ? '1px solid var(--border)' : 'none',
              textAlign: 'left', background: 'none', width: '100%', cursor: 'pointer',
            }}
          >
            <div style={{
              width: 24, height: 24, borderRadius: '50%',
              border: isDone ? 'none' : `1.5px solid var(--border-strong)`,
              background: isDone ? color : 'transparent',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0, marginTop: 1,
            }}>
              {isDone && (
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{
                fontSize: 14, fontWeight: 400,
                color: isDone ? 'var(--text-light)' : 'var(--text)',
                textDecoration: isDone ? 'line-through' : 'none',
                lineHeight: 1.4,
              }}>{step.label}</div>
              {step.note && !isDone && (
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2, lineHeight: 1.4 }}>
                  {step.note}
                </div>
              )}
            </div>
          </button>
        )
      })}
    </div>
  )
}
