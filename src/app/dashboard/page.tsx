'use client'

import React, { useState } from 'react'

export default function Dashboard() {
  const [balances] = useState({ USDT: '12,450.00', TON: '842.5', ETH: '3.82', WLD: '1,204' })
  const [username] = useState('kay')
  const [verified] = useState(true)

  const handleAction = (action: string) => {
    alert(`Action triggered: ${action} (wired to backend)`)
  }

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 20px' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: 8 }}>Account Command Center</h1>
      <p style={{ color: '#888', marginBottom: 32 }}>Unified view across 70+ chains • Quantum-routed in real time</p>

      {/* Inline version of Command Center */}
      <div style={{ background: '#0a0f14', padding: 24, color: '#f0f0f0' }}>
        <div style={{ marginBottom: 16 }}>
          <span style={{ color: '#00ff88', fontSize: 20 }}>{username}.2bnk</span>
          {verified && <span style={{ color: '#22c55e', marginLeft: 8 }}>✓</span>}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 16, marginBottom: 24 }}>
          {Object.entries(balances).map(([token, amount]) => (
            <div key={token} style={{ background: '#111', padding: 16 }}>
              <div style={{ fontSize: 12, color: '#888' }}>{token}</div>
              <div style={{ fontSize: 20, fontWeight: 700 }}>{amount}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8 }}>
          <button onClick={() => handleAction('RECEIVE')} style={{ background: '#00ff88', color: '#000', padding: 12, border: 'none', cursor: 'pointer' }}>Receive</button>
          <button onClick={() => handleAction('SEND')} style={{ background: '#00ff88', color: '#000', padding: 12, border: 'none', cursor: 'pointer' }}>Send</button>
          <button onClick={() => handleAction('SWAP')} style={{ background: '#00ff88', color: '#000', padding: 12, border: 'none', cursor: 'pointer' }}>Swap</button>
        </div>
      </div>

      <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        <div style={{ background: '#111', padding: 24, border: '1px solid #222' }}>
          <div style={{ color: '#00ff88', fontSize: 13, marginBottom: 8 }}>QUANTUM ROUTING MESH</div>
          <div style={{ fontSize: 22 }}>Active • 0.3s avg latency</div>
          <div style={{ fontSize: 12, color: '#666', marginTop: 4 }}>Intercepting mempool • Auto gas conversion enabled</div>
        </div>
        <div style={{ background: '#111', padding: 24, border: '1px solid #222' }}>
          <div style={{ color: '#00ff88', fontSize: 13, marginBottom: 8 }}>INTENT ENGINE</div>
          <input 
            type="text" 
            placeholder="Try: 'send 50 USDT to @mama on friday'" 
            style={{ width: '100%', background: '#000', border: '1px solid #333', padding: 12, marginTop: 8 }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                fetch('http://localhost:3001/api/v1/intent', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ input: (e.target as HTMLInputElement).value })
                }).then(r => r.json()).then(alert)
              }
            }}
          />
        </div>
      </div>
    </div>
  )
}
