import React, { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useEnrollment } from '../context/EnrollmentContext.jsx'
import Input from '../components/Input.jsx'
import FormNav from '../components/FormNav.jsx'
import Card from '../components/Card.jsx'

export default function ContributionsForm() {
  const { data, update } = useEnrollment()
  const [form, setForm] = useState(data.contributions)
  const nav = useNavigate()

  const totalPct = useMemo(() => {
    const nums = [form.preTaxPercent, form.rothPercent, form.afterTaxPercent].map(x => parseFloat(x || 0))
    return nums.reduce((a, b) => a + b, 0)
  }, [form])

  const onSubmit = (e) => {
    e.preventDefault()
    update('contributions', form)
    nav('/beneficiaries')
  }

  return (
    <div className="page">
      <h2>Contributions</h2>
      <p className="notice">
        Enter desired contribution rates (pre-tax, Roth, and/or after-tax). Plans and IRS rules differ; this form only collects preferences.
      </p>

      <form onSubmit={onSubmit}>
        <div className="grid three">
          <Input label="Pre-tax %" type="number" min="0" max="100" step="0.5" value={form.preTaxPercent} onChange={v => setForm({ ...form, preTaxPercent: v })} />
          <Input label="Roth %" type="number" min="0" max="100" step="0.5" value={form.rothPercent} onChange={v => setForm({ ...form, rothPercent: v })} />
          <Input label="After-tax %" type="number" min="0" max="100" step="0.5" value={form.afterTaxPercent} onChange={v => setForm({ ...form, afterTaxPercent: v })} />
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: '.5rem', marginTop: '.5rem' }} className="small">
          <input
            type="checkbox"
            checked={!!form.autoIncrease}
            onChange={e => setForm({ ...form, autoIncrease: e.target.checked })}
          />
          Enable annual auto-increase
        </label>

        <div className="small" style={{ marginTop: '.35rem' }}>
          Total entered: <span className={totalPct > 100 ? 'bad' : ''}>{totalPct}%</span>
        </div>

        <Card title="What these mean (quick refresher)">
          <ul className="small" style={{ margin: 0, paddingLeft: '1rem' }}>
            <li>Pre-tax (traditional) contributions reduce current taxable income; withdrawals taxed later.</li>
            <li>Roth 401(k) contributions are after-tax; qualified withdrawals are tax-free.</li>
            <li>Some plans also allow after-tax contributions (often for “mega backdoor Roth” strategies).</li>
          </ul>
        </Card>

        <FormNav back="/employment" />
      </form>
    </div>
  )
}
