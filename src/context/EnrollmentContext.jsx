import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'enrollmentData_v1'

const defaultData = {
  personal: { firstName: '', lastName: '', dob: '', ssnLast4: '', email: '', phone: '', address: '' },
  employment: { employeeId: '', hireDate: '', eligibilityDate: '', compensation: '' },
  contributions: { preTaxPercent: '', rothPercent: '', afterTaxPercent: '', autoIncrease: false },
  beneficiaries: [{ name: '', relationship: '', birthDate: '', share: '100' }],
}

const EnrollmentContext = createContext(null)

export function EnrollmentProvider({ children }) {
  const [data, setData] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : defaultData
    } catch {
      return defaultData
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  }, [data])

  const update = (section, values) => setData(prev => ({ ...prev, [section]: values }))
  const reset = () => {
    localStorage.removeItem(STORAGE_KEY)
    setData(defaultData)
  }

  const value = useMemo(() => ({ data, update, reset }), [data])

  return <EnrollmentContext.Provider value={value}>{children}</EnrollmentContext.Provider>
}

export function useEnrollment() {
  const ctx = useContext(EnrollmentContext)
  if (!ctx) throw new Error('useEnrollment must be used within EnrollmentProvider')
  return ctx
}
