import React from 'react'
import { Link } from 'react-router-dom'

export default function Intro() {
  return (
    <div className="page">
      <h2>Welcome</h2>
      <p className="small">
        This demo collects basic info to enroll a participant into a company 401(k) plan.
        Your entries are preserved across pages and refreshes using localStorage.
      </p>
      <div className="toolbar">
        <Link className="btn primary" to="/personal">Start</Link>
        <Link className="btn" to="/review">Skip to Review</Link>
      </div>
    </div>
  )
}
