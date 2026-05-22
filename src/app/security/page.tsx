'use client'

import React from 'react'

export default function Security() {
  return (
    <div style={{ maxWidth: 800, margin: '40px auto', padding: 20 }}>
      <h1>Security & Limits</h1>

      <div style={{ display: 'grid', gap: 16, marginTop: 24 }}>
        <div style={{ background: '#111', padding: 20 }}>
          <strong>Daily Transaction Limit</strong> — 1000 TON / 1000 WLD (verified accounts)
          <div style={{ fontSize: 12, color: '#888' }}>Unverified: 100 TON equivalent</div>
        </div>
        <div style={{ background: '#111', padding: 20 }}>
          <strong>Biometric MPC Shredding</strong> — Status: <span style={{ color: '#00ff88' }}>Active</span>
          <div style={{ fontSize: 12, color: '#888' }}>Your private key is split and bound to heartbeat + voiceprint</div>
        </div>
        <div style={{ background: '#111', padding: 20 }}>
          <strong>4-of-7 Founder Multisig</strong> — All large treasury movements require 4 founder approvals + 24h timelock
        </div>
      </div>

      <a href="/recovery" style={{ display: 'inline-block', marginTop: 24, color: '#00ff88' }}>Manage Recovery Methods →</a>
    </div>
  )
}
