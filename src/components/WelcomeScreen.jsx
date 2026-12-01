// // function WelcomeScreen({ onStart }) {
// //   return (
// //     <div className="welcome-screen">
// //       <div className="welcome-icon">
// //         <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
// //           <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
// //           <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
// //           <line x1="12" x2="12" y1="19" y2="22" />
// //         </svg>
// //       </div>

// //       <h1 className="welcome-title">Speech Screening Assessment</h1>

// //       <p className="welcome-description">
// //         Complete a series of speech tasks to help screen for potential voice and speech patterns. 
// //         This assessment takes approximately 5-7 minutes and requires microphone access.
// //       </p>

// //       <div className="welcome-features">
// //         <div className="feature-item">
// //           <div className="feature-number">6</div>
// //           <div className="feature-label">Speech Tasks</div>
// //         </div>
// //         <div className="feature-item">
// //           <div className="feature-number">5-7</div>
// //           <div className="feature-label">Minutes Total</div>
// //         </div>
// //         <div className="feature-item">
// //           <div className="feature-number">100%</div>
// //           <div className="feature-label">Private & Secure</div>
// //         </div>
// //       </div>

// //       <button className="start-button" onClick={onStart}>
// //         Begin Assessment
// //       </button>
// //     </div>
// //   )
// // }

// // export default WelcomeScreen
// function WelcomeScreen({ onStart }) {
//   return (
//     <div className="welcome-screen">

//       {/* Brain / neural wave icon */}
//       <div className="welcome-icon">
//         <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
//           <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.46 2.5 2.5 0 0 1-1.98-3 2.5 2.5 0 0 1-1.32-4.24A2.5 2.5 0 0 1 5.5 7a2.5 2.5 0 0 1 4-2Z" />
//           <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.46 2.5 2.5 0 0 0 1.98-3 2.5 2.5 0 0 0 1.32-4.24A2.5 2.5 0 0 0 18.5 7a2.5 2.5 0 0 0-4-2Z" />
//         </svg>
//       </div>

//       <div className="welcome-badge">AI-Powered Screening</div>

//       <h1 className="welcome-title">Parkinson's Speech<br />Screening Tool</h1>

//       <p className="welcome-description">
//         Early detection matters. This assessment analyses your voice and speech patterns 
//         to help screen for early indicators associated with Parkinson's disease. 
//         It takes just 5–7 minutes and requires microphone access.
//       </p>

//       <div className="welcome-features">
//         <div className="feature-item">
//           <div className="feature-icon">🎙️</div>
//           <div className="feature-number">6</div>
//           <div className="feature-label">Speech Tasks</div>
//         </div>
//         <div className="feature-item">
//           <div className="feature-icon">⏱️</div>
//           <div className="feature-number">5–7</div>
//           <div className="feature-label">Minutes Total</div>
//         </div>
//         <div className="feature-item">
//           <div className="feature-icon">🔒</div>
//           <div className="feature-number">100%</div>
//           <div className="feature-label">Private & Secure</div>
//         </div>
//       </div>


//       <button className="start-button" onClick={onStart}>
//         Begin Assessment →
//       </button>
//     </div>
//   )
// }

// export default WelcomeScreen

import { useState } from 'react'

function WelcomeScreen({ onStart, error }) {
  const [code, setCode] = useState('')
  const [checking, setChecking] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!code.trim() || checking) return
    setChecking(true)
    try {
      await onStart(code.trim())
    } finally {
      setChecking(false)
    }
  }

  return (
    <div className="welcome-screen">
      <div className="welcome-badge">
        <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
          <circle cx="5" cy="5" r="5" />
        </svg>
        AI-Powered Screening
      </div>

      <div className="welcome-icon">
        {/* Brain SVG */}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.46 2.5 2.5 0 0 1-1.98-3 2.5 2.5 0 0 1-1.32-4.24A2.5 2.5 0 0 1 5.5 7a2.5 2.5 0 0 1 4-2Z" />
          <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.46 2.5 2.5 0 0 0 1.98-3 2.5 2.5 0 0 0 1.32-4.24A2.5 2.5 0 0 0 18.5 7a2.5 2.5 0 0 0-4-2Z" />
        </svg>
      </div>

      <h1 className="welcome-title">
        Parkinson's Speech<br />Screening Tool
      </h1>

      <p className="welcome-description">
        Early detection matters. This assessment uses AI to analyse your voice
        and speech patterns for indicators associated with Parkinson's disease.
        Takes just 5–7 minutes and requires microphone access.
      </p>

      <div className="welcome-features">
        <div className="feature-item">
          <div className="feature-icon">🎙️</div>
          <div className="feature-number">6</div>
          <div className="feature-label">Speech Tasks</div>
        </div>
        <div className="feature-item">
          <div className="feature-icon">⏱️</div>
          <div className="feature-number">5–7</div>
          <div className="feature-label">Minutes Total</div>
        </div>
        <div className="feature-item">
          <div className="feature-icon">🔒</div>
          <div className="feature-number">100%</div>
          <div className="feature-label">Private & Secure</div>
        </div>
      </div>

      {error && (
        <div style={{
          marginBottom: '1.5rem',
          padding: '0.75rem 1.25rem',
          background: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid rgba(239, 68, 68, 0.3)',
          borderRadius: 'var(--radius, 12px)',
          fontSize: '0.82rem',
          color: '#ef4444',
          lineHeight: '1.4',
          textAlign: 'center'
        }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', width: '100%' }}>
        <label htmlFor="hospital-code" style={{ fontSize: '0.85rem', fontWeight: 600, color: '#334155' }}>
          Hospital code
        </label>
        <input
          id="hospital-code"
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Enter your hospital code"
          aria-describedby="hospital-code-help"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          style={{
            width: '100%',
            maxWidth: '320px',
            padding: '0.8rem 1rem',
            fontSize: '1rem',
            textAlign: 'center',
            letterSpacing: '0.08em',
            borderRadius: 'var(--radius, 12px)',
            border: '1px solid rgba(0, 212, 255, 0.35)',
            background: 'rgba(255, 255, 255, 0.9)',
            color: '#0f172a',
            outline: 'none',
          }}
        />
        <p id="hospital-code-help" style={{ margin: '-0.5rem 0 0', fontSize: '0.78rem', color: '#475569' }}>
          Your hospital staff will give you this code.
        </p>
        <button
          type="submit"
          className="start-button"
          disabled={!code.trim() || checking}
          style={{ opacity: !code.trim() || checking ? 0.6 : 1, cursor: !code.trim() || checking ? 'not-allowed' : 'pointer' }}
        >
          {checking ? 'Checking…' : 'Begin Assessment →'}
        </button>
      </form>

      {/* Session & Tab Disclaimer */}
      <div className="welcome-disclaimer" style={{
        boxSizing: 'border-box',
        width: '100%',
        maxWidth: '520px',
        margin: '2rem auto 0',
        padding: '1rem 1.25rem',
        background: 'rgba(0, 212, 255, 0.04)',
        border: '1px solid rgba(0, 212, 255, 0.15)',
        borderRadius: 'var(--radius, 12px)',
        fontSize: '0.78rem',
        lineHeight: '1.5',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.6rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.45rem' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
          <strong style={{ color: '#0f172a', fontWeight: '700', fontSize: '0.82rem' }}>
            Before you start
          </strong>
        </div>
        <p style={{ color: '#334155', textAlign: 'center', margin: 0 }}>
          Please share the 6-character red code shown at the top left of each task with your doctor.
        </p>
        <p style={{ color: '#334155', textAlign: 'center', margin: 0 }}>
          Refreshing the page keeps your progress. Closing the tab, or choosing Retake Assessment, starts a new session and you'll need to enter the hospital code again.
        </p>
      </div>
    </div>
  )
}

export default WelcomeScreen