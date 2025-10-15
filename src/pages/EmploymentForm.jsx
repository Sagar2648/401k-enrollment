import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useEnrollment } from '../context/EnrollmentContext.jsx'
import Input from '../components/Input.jsx'
import FormNav from '../components/FormNav.jsx'

export default function EmploymentForm() {
  const { data, update } = useEnrollment()
  const [form, setForm] = useState(data.employment)
  const nav = useNavigate()

  const onSubmit = (e) => {
    e.preventDefault()
    update('employment', form)
    nav('/contributions')
  }

  return (
    <div className="page">
      <h2>Employment Details</h2>
      <form onSubmit={onSubmit} className="grid two">
        <Input label="Employee ID" value={form.employeeId} onChange={v => setForm({ ...form, employeeId: v })} />
        <Input label="Hire date" type="date" value={form.hireDate} onChange={v => setForm({ ...form, hireDate: v })} />
        <Input label="Eligibility date" type="date" value={form.eligibilityDate} onChange={v => setForm({ ...form, eligibilityDate: v })} />
        <Input label="Annual compensation (USD)" type="number" min="0" step="0.01" value={form.compensation} onChange={v => setForm({ ...form, compensation: v })} />
        <FormNav back="/personal" />
      </form>
    </div>
  )
}
