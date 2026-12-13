// src/components/login/LoginPage.jsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../auth/AuthContext'

const ENTITES = [
  { username: 'mehdi',                  label: 'Admin',                          site: '' },
  { username: 'chaimae',                label: 'Chaimae',                        site: '' },
  // ── Jorf ──────────────────────────────────────────────────────────────────
  { username: 'JLN-SAP',               label: 'JLN-SAP',                        site: 'Jorf' },
  { username: 'JLN-PAP',               label: 'JLN-PAP',                        site: 'Jorf' },
  { username: 'MAP SOLUBLE',            label: 'MAP SOLUBLE',                    site: 'Jorf' },
  { username: 'JF05',                   label: 'JF05',                           site: 'Jorf' },
  { username: 'ENERGY JORF',            label: 'ENERGY JORF',                    site: 'Jorf' },
  { username: 'AMONIAC',                label: 'AMONIAC',                        site: 'Jorf' },
  { username: 'FUSION PORT',            label: 'FUSION PORT',                    site: 'Jorf' },
  { username: 'ACIDE PHOSPHORIQUE',     label: 'ACIDE PHOSPHORIQUE',             site: 'Jorf' },
  { username: 'PHOSPHATE',              label: 'PHOSPHATE',                      site: 'Jorf' },
  { username: 'EXTENTION ENGRAIS',      label: 'EXTENTION ENGRAIS',              site: 'Jorf' },
  { username: 'REPRISE EAU DE MER',     label: 'REPRISE EAU DE MER',             site: 'Jorf' },
  { username: 'POMPAGE',                label: 'POMPAGE',                        site: 'Jorf' },
  { username: 'REM4 ET DEVERSOIR',      label: 'REM4 ET DEVERSOIR',              site: 'Jorf' },
  { username: 'JFC1',                   label: 'JFC1',                           site: 'Jorf' },
  { username: 'JFC2',                   label: 'JFC2',                           site: 'Jorf' },
  { username: 'JFC3',                   label: 'JFC3',                           site: 'Jorf' },
  { username: 'JFC4',                   label: 'JFC4',                           site: 'Jorf' },
  { username: 'JLN-ENGRAIS',            label: 'JLN-ENGRAIS',                    site: 'Jorf' },
  { username: 'JF08',                   label: 'JF08',                           site: 'Jorf' },
  { username: 'BLOC7 ET 8',             label: 'BLOC7 ET 8',                     site: 'Jorf' },
  { username: 'BLOC9',                  label: 'BLOC9',                          site: 'Jorf' },
  { username: 'BLOC10',                 label: 'BLOC10',                         site: 'Jorf' },
  { username: 'Water Facilities JORF',  label: 'Water Facilities JORF',          site: 'Jorf' },
  { username: 'EMAPHOS',                label: 'EMAPHOS',                        site: 'Jorf' },
  { username: 'IMACID',                 label: 'IMACID',                         site: 'Jorf' },
  { username: 'PMP',                    label: 'PMP',                            site: 'Jorf' },
  // ── Safi ──────────────────────────────────────────────────────────────────
  { username: 'MP1',                    label: 'MP1',                            site: 'Safi' },
  { username: 'Water Facilities Safi',  label: 'Water Facilities Safi',          site: 'Safi' },
  { username: 'Maroc Chimie',           label: 'Maroc Chimie',                   site: 'Safi' },
  { username: 'FEEDS',                  label: 'FEEDS',                          site: 'Safi' },
  { username: 'MP2',                    label: 'MP2',                            site: 'Safi' },
  { username: 'SAFI PORT FUSION',       label: 'SAFI PORT FUSION',               site: 'Safi' },
]

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const ok = await login(username.trim(), password)
    setLoading(false)
    if (ok) {
      navigate('/hub', { replace: true })
    } else {
      setError('Identifiant ou mot de passe incorrect.')
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0b2e63',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Inter', sans-serif",
    }}>
      <div style={{
        width: 400,
        background: '#fff',
        borderRadius: 16,
        boxShadow: '0 24px 80px rgba(0,0,0,0.35)',
        padding: '48px 40px 40px',
      }}>
        {/* Logo / brand */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <img
            src="/jesa-logo.png"
            alt="JESA Reliability Hub"
            style={{ width: 140, height: 'auto', objectFit: 'contain', marginBottom: 12 }}
          />
          <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: 28, color: '#0f1f3d', letterSpacing: '-0.5px', lineHeight: 1 }}>
            JES<span style={{ color: '#2563eb' }}>A</span>
          </div>
          <div style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, fontSize: 13, color: '#0f1f3d', letterSpacing: '2.5px', marginTop: 4 }}>
            RELIABILITY HUB
          </div>
          <div style={{ fontSize: 10.5, color: '#94a3b8', letterSpacing: '1.5px', marginTop: 6 }}>
            — PLATEFORME DE FIABILITÉ INDUSTRIELLE —
          </div>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#0ea5e9', letterSpacing: '2px', marginTop: 5 }}>
            IA
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 18 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 6 }}>
              Entité
            </label>
            <select
              value={username}
              onChange={e => setUsername(e.target.value)}
              required
              style={{
                width: '100%', boxSizing: 'border-box',
                padding: '10px 14px', borderRadius: 8,
                border: '1.5px solid #e2e8f0',
                fontSize: 14, color: username ? '#1e293b' : '#94a3b8',
                outline: 'none', transition: 'border-color .15s',
                background: '#fff', cursor: 'pointer', appearance: 'none',
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2.5'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
                backgroundRepeat: 'no-repeat', backgroundPosition: 'right 14px center',
              }}
              onFocus={e => { e.target.style.borderColor = '#1a3a6b' }}
              onBlur={e => { e.target.style.borderColor = '#e2e8f0' }}
            >
              <option value="" disabled>— Sélectionnez votre entité —</option>
              {ENTITES.filter(e => e.site !== '').map(e => (
                <option key={e.username} value={e.username}>{e.label}</option>
              ))}
              <optgroup label="── Admin ─────────────────">
                {ENTITES.filter(e => e.site === '').map(e => (
                  <option key={e.username} value={e.username}>{e.label}</option>
                ))}
              </optgroup>
            </select>
          </div>

          <div style={{ marginBottom: 24 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 6 }}>
              Mot de passe
            </label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              required
              style={{
                width: '100%', boxSizing: 'border-box',
                padding: '10px 14px', borderRadius: 8,
                border: '1.5px solid #e2e8f0',
                fontSize: 14, color: '#1e293b',
                outline: 'none', transition: 'border-color .15s',
              }}
              onFocus={e => { e.target.style.borderColor = '#1a3a6b' }}
              onBlur={e => { e.target.style.borderColor = '#e2e8f0' }}
            />
          </div>

          {error && (
            <div style={{
              background: '#fef2f2', border: '1px solid #fca5a5',
              borderRadius: 8, padding: '10px 14px',
              color: '#b91c1c', fontSize: 13, marginBottom: 18,
            }}>
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%', padding: '12px',
              background: loading ? '#94a3b8' : '#0b2e63',
              color: '#fff', border: 'none', borderRadius: 8,
              fontSize: 14, fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'opacity .15s',
            }}
          >
            {loading ? 'Connexion…' : 'Se connecter'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: 28, fontSize: 11, color: '#94a3b8' }}>
          
        </div>
      </div>
    </div>
  )
}
