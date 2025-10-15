import React from 'react'

export default function ConfirmDialog({ open, title = 'Are you sure?', message, onConfirm, onCancel }) {
  if (!open) return null
  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50
      }}
      onClick={onCancel}
    >
      <div
        className="card"
        style={{ width: 'min(520px, 92vw)' }}
        onClick={e => e.stopPropagation()}
      >
        <h3 style={{ marginTop: 0 }}>{title}</h3>
        <p className="small" style={{ marginTop: '.25rem' }}>
          {message || 'Please confirm you want to continue.'}
        </p>
        <div className="toolbar" style={{ marginTop: '.75rem' }}>
          <button className="btn" onClick={onCancel}>Cancel</button>
          <button className="btn primary" onClick={onConfirm}>Confirm</button>
        </div>
      </div>
    </div>
  )
}
