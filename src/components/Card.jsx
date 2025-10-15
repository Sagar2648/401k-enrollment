import React from 'react'

export default function Card({ title, children }) {
  return (
    <div className="card">
      {title ? <div style={{ fontWeight: 700, marginBottom: '.35rem' }}>{title}</div> : null}
      {children}
    </div>
  )
}
