import React, { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useEnrollment } from '../context/EnrollmentContext.jsx'
import Input from '../components/Input.jsx'
import FormNav from '../components/FormNav.jsx'
import Card from '../components/Card.jsx'

export default function BeneficiariesForm() {
  const { data, update } = useEnrollment()
  const [list, setList] = useState(data.beneficiaries || [{ name: '', relationship: '', birthDate: '', share: '100' }])
  const nav = useNavigate()

  const totalShare = useMemo(() => list.map(x => parseFloat(x.share || 0)).reduce((a, b) => a + b, 0), [list])

  const change = (i, key, val) => setList(prev => prev.map((b, idx) => (idx === i ? { ...b, [key]: val } : b)))
  const add = () => setList(prev => [...prev, { name: '', relationship: '', birthDate: '', share: '' }])
  const remove = (i) => setList(prev => prev.filter((_, idx) => idx !== i))

  const onSubmit = (e) => {
    e.preventDefault()
    update('beneficiaries', list)
    nav('/review')
  }

  return (
    <div className="page">
      <h2>Beneficiaries</h2>
      <form onSubmit={onSubmit}>
        <div className="grid" style={{ gap: '1rem' }}>
          {list.map((b, i) => (
            <Card key={i} title={`Beneficiary ${i + 1}`}>
              <div className="grid two">
                <Input label="Name" value={b.name} onChange={v => change(i, 'name', v)} required />
                <Input label="Relationship" value={b.relationship} onChange={v => change(i, 'relationship', v)} />
                <Input label="Birth date" type="date" value={b.birthDate} onChange={v => change(i, 'birthDate', v)} />
                <Input label="Share %" type="number" min="0" max="100" step="0.1" value={b.share} onChange={v => change(i, 'share', v)} />
              </div>
              <div className="toolbar" style={{ marginTop: '.5rem' }}>
                <span />
                {list.length > 1 && (
                  <button type="button" className="btn danger" onClick={() => remove(i)}>Remove</button>
                )}
              </div>
            </Card>
          ))}
        </div>
        <div className="toolbar">
          <button type="button" className="btn" onClick={add}>+ Add beneficiary</button>
          <div className="small">Total allocation: <span className={totalShare !== 100 ? 'bad' : ''}>{totalShare}%</span></div>
        </div>
        <FormNav back="/contributions" nextLabel="Review" />
      </form>
    </div>
  )
}
