import React from 'react'
import { Link } from 'react-router-dom'

export default function FormNav({ back = '/', nextLabel = 'Next' }) {
  return (
    <div className="toolbar">
      <Link className="btn" to={back}>Back</Link>
      <button className="btn primary" type="submit">{nextLabel}</button>
    </div>
  )
}
