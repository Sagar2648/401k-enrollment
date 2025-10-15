import React from 'react'
import { Link } from 'react-router-dom'
import { useEnrollment } from '../context/EnrollmentContext.jsx'

export default function Submitted() {
  const { data } = useEnrollment()
  return (
    <div className="page">
      <h2>Enrollment Submitted</h2>
      <p className="small">Read-only snapshot of what you submitted:</p>
      <pre className="snapshot">{JSON.stringify(data, null, 2)}</pre>
      <div style={{ marginTop: '1rem' }}>
        <Link className="link-btn" to="/">Return home</Link>
      </div>
    </div>
  )
}
