import React from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { EnrollmentProvider } from './context/EnrollmentContext.jsx'
import Intro from './pages/Intro.jsx'
import PersonalForm from './pages/PersonalForm.jsx'
import EmploymentForm from './pages/EmploymentForm.jsx'
import ContributionsForm from './pages/ContributionsForm.jsx'
import BeneficiariesForm from './pages/BeneficiariesForm.jsx'
import Review from './pages/Review.jsx'
import Submitted from './pages/Submitted.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'

function ProgressBar() {
  const steps = ['/personal', '/employment', '/contributions', '/beneficiaries', '/review']
  const { pathname } = useLocation()
  const idx = steps.indexOf(pathname)
  const current = idx >= 0 ? idx + 1 : 0
  const total = steps.length
  const percent = current > 0 ? (current / total) * 100 : 0

  return (
    <div className="container" style={{ paddingTop: 0 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem', margin: '.5rem 0 .75rem' }}>
        <div style={{ flex: 1, height: 6, background: '#e2e8f0', borderRadius: 4 }}>
          <div
            style={{
              width: `${percent}%`,
              height: 6,
              background: 'var(--primary)',
              borderRadius: 4,
              transition: 'width .3s ease'
            }}
          />
        </div>
        <div className="small" style={{ minWidth: 90, textAlign: 'right' }}>
          {current > 0 ? `Step ${current} of ${total}` : '—'}
        </div>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <EnrollmentProvider>
      <div className="app">
        <header className="app__header">
          <div className="container header__inner">
            <h1 className="brand">401(k) Enrollment</h1>
            <nav className="nav" style={{ display: 'flex', alignItems: 'center', gap: '.75rem' }}>
              <Link to="/">Intro</Link>
              <Link to="/personal">Personal</Link>
              <Link to="/employment">Employment</Link>
              <Link to="/contributions">Contributions</Link>
              <Link to="/beneficiaries">Beneficiaries</Link>
              <Link to="/review">Review</Link>
              <span style={{ marginLeft: 'auto' }} />
              <ThemeToggle />
            </nav>
          </div>
          <ProgressBar />
        </header>

        <main className="container">
          <Routes>
            <Route path="/" element={<Intro />} />
            <Route path="/personal" element={<PersonalForm />} />
            <Route path="/employment" element={<EmploymentForm />} />
            <Route path="/contributions" element={<ContributionsForm />} />
            <Route path="/beneficiaries" element={<BeneficiariesForm />} />
            <Route path="/review" element={<Review />} />
            <Route path="/submitted" element={<Submitted />} />
          </Routes>

          <footer className="footer" style={{ textAlign: "center" }}>
  <div style={{ marginBottom: "0.75rem" }}>
    © 2025 • 401(k) Enrollment Demo • Built with React + Vite 
  </div>

  <div style={{ display: "flex", justifyContent: "center", gap: "1.5rem" }}>
    {/* GitHub logo */}
    <a
      href="https://github.com/Sagar2648"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="GitHub"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="currentColor"
        style={{ color: "var(--text)" }}
      >
        <path d="M12 0C5.37 0 0 5.373 0 12a12 12 0 0 0 8.207 11.387c.6.112.793-.262.793-.583 0-.287-.011-1.243-.016-2.255-3.338.726-4.042-1.61-4.042-1.61-.546-1.385-1.333-1.754-1.333-1.754-1.09-.75.082-.735.082-.735 1.205.085 1.84 1.238 1.84 1.238 1.07 1.834 2.808 1.305 3.493.998.108-.776.418-1.305.76-1.605-2.665-.305-5.467-1.332-5.467-5.93 0-1.31.467-2.382 1.236-3.223-.124-.303-.536-1.526.118-3.176 0 0 1.008-.322 3.3 1.23a11.37 11.37 0 0 1 3.003-.404c1.018.005 2.045.138 3.003.404 2.29-1.552 3.297-1.23 3.297-1.23.656 1.65.244 2.873.12 3.176.77.841 1.235 1.913 1.235 3.223 0 4.61-2.807 5.623-5.482 5.92.43.37.823 1.102.823 2.222 0 1.606-.015 2.902-.015 3.296 0 .324.19.699.8.58A12.002 12.002 0 0 0 24 12c0-6.627-5.373-12-12-12z" />
      </svg>
    </a>

    {/* LinkedIn logo */}
    <a
      href="https://www.linkedin.com/in/sagar-bhusal7/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="LinkedIn"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="currentColor"
        style={{ color: "var(--text)" }}
      >
        <path d="M19 0h-14c-2.761 0-5 2.238-5 5v14c0 2.762 2.239 5 5 5h14c2.762 0 5-2.238 5-5v-14c0-2.762-2.238-5-5-5zm-11 19h-3v-9h3v9zm-1.5-10.29c-.966 0-1.75-.787-1.75-1.75s.784-1.75 1.75-1.75 1.75.787 1.75 1.75-.784 1.75-1.75 1.75zm13.5 10.29h-3v-4.604c0-1.098-.022-2.511-1.531-2.511-1.533 0-1.768 1.195-1.768 2.43v4.685h-3v-9h2.879v1.233h.041c.401-.758 1.379-1.558 2.838-1.558 3.035 0 3.594 2.001 3.594 4.601v4.724z" />
      </svg>
    </a>
  </div>
</footer>

        </main>
      </div>
    </EnrollmentProvider>
  )
}
