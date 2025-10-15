import React from 'react'

export default function Input({ label, className = '', onChange, ...rest }) {
  return (
    <label className={`input ${className}`}>
      <span>{label}</span>
      <input onChange={e => onChange?.(e.target.value)} {...rest} />
    </label>
  )
}
