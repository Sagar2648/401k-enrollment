import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useEnrollment } from '../context/EnrollmentContext.jsx'
import Input from '../components/Input.jsx'
import FormNav from '../components/FormNav.jsx'

export default function PersonalForm() {
  const { data, update } = useEnrollment()
  const [form, setForm] = useState(data.personal)
  const nav = useNavigate()

  const onSubmit = (e) => {
    e.preventDefault()
    update('personal', form)
    nav('/employment')
  }

  return (
    <div className="page">
      <h2>Personal Information</h2>
      <form onSubmit={onSubmit} className="grid two">
        <Input label="First name" value={form.firstName} onChange={v => setForm({ ...form, firstName: v })} required />
        <Input label="Last name" value={form.lastName} onChange={v => setForm({ ...form, lastName: v })} required />
        <Input label="Date of birth" type="date" value={form.dob} onChange={v => setForm({ ...form, dob: v })} required />
        <Input
          label="SSN (last 4)"
          value={form.ssnLast4}
          maxLength={4}
          onChange={v => setForm({ ...form, ssnLast4: v.replace(/\D/g, '').slice(0, 4) })}
          required
        />
        <Input label="Email" type="email" value={form.email} onChange={v => setForm({ ...form, email: v })} required />
        <Input label="Phone" value={form.phone} onChange={v => setForm({ ...form, phone: v })} />
        <Input className="grid-span-2" label="Address" value={form.address} onChange={v => setForm({ ...form, address: v })} />
        <FormNav back="/" />
      </form>
    </div>
  )
}
