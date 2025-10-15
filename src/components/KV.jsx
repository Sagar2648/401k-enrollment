import React from 'react'

export default function KV({ o, maskKeys = [] }) {
  const entries = Object.entries(o || {})
  if (!entries.length) return <div className="small">No data</div>
  return (
    <dl className="kv">
      {entries.map(([k, v]) => (
        <React.Fragment key={k}>
          <dt>{k}</dt>
          <dd>{maskKeys.includes(k) ? '••••' : String(v)}</dd>
        </React.Fragment>
      ))}
    </dl>
  )
}
