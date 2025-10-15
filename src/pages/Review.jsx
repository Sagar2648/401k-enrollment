import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useEnrollment } from '../context/EnrollmentContext.jsx'
import Card from '../components/Card.jsx'
import KV from '../components/KV.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'

export default function Review() {
  const { data, reset } = useEnrollment()
  const nav = useNavigate()
  const [confirmOpen, setConfirmOpen] = useState(false)

  const submit = () => {
    // In a real app you'd POST `data` to your backend here.
    setConfirmOpen(false)
    alert('Submitted! We will show a summary next.')
    nav('/submitted')
  }

  return (
    <div className="page">
      <h2>Review & Submit</h2>
      <div className="grid" style={{ gap: '1rem' }}>
        <Card title="Personal"><KV o={data.personal} maskKeys={['ssnLast4']} /></Card>
        <Card title="Employment"><KV o={data.employment} /></Card>
        <Card title="Contributions"><KV o={data.contributions} /></Card>
        <Card title="Beneficiaries">
          <table className="table">
            <thead>
              <tr><th>Name</th><th>Relationship</th><th>Birth date</th><th>Share %</th></tr>
            </thead>
            <tbody>
              {data.beneficiaries?.map((b, i) => (
                <tr key={i}><td>{b.name}</td><td>{b.relationship}</td><td>{b.birthDate}</td><td>{b.share}</td></tr>
              ))}
            </tbody>
          </table>
        </Card>
        <div className="toolbar">
          <button className="btn primary" onClick={() => setConfirmOpen(true)}>Submit</button>
          <button className="btn" onClick={reset}>Reset all</button>
        </div>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Submit Enrollment?"
        message="Please confirm that all of your details are correct. You can edit any section before submitting."
        onCancel={() => setConfirmOpen(false)}
        onConfirm={submit}
      />
    </div>
  )
}
