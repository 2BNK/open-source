'use client'

import React, { useState } from 'react'
import { HDWalletManager } from '../../wallet/hd-wallet'
import Link from 'next/link'

export default function Login() {
  const [mode, setMode] = useState<'username' | 'seed'>('username')
  const [username, setUsername] = useState('')
  const [seed, setSeed] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const walletManager = new HDWalletManager()

  const loginWithUsername = async () => {
    setLoading(true)
    // In real app this would verify signature or session
    localStorage.setItem('2bnk-user', username)
    window.location.href = '/dashboard'
  }

  const restoreWithSeed = async () => {
    if (!seed.trim()) {
      setError('Enter your 12 or 24 word seed phrase')
      return
    }
    setLoading(true)
    try {
      await walletManager.restoreFromSeed(seed.trim())
      window.location.href = '/dashboard'
    } catch (e) {
      setError('Invalid seed phrase. Please check and try again.')
    }
    setLoading(false)
  }

  return (
    <div style={{ maxWidth: '520px', margin: '60px auto', padding: 20 }}>
      <h1>Login to 2BNK</h1>

      <div style={{ marginTop: 24, display: 'flex', gap: 12 }}>
        <button onClick={() => setMode('username')} style={{ padding: '8px 16px', background: mode === 'username' ? '#00ff88' : '#222', color: mode === 'username' ? '#000' : '#fff' }}>Username</button>
        <button onClick={() => setMode('seed')} style={{ padding: '8px 16px', background: mode === 'seed' ? '#00ff88' : '#222', color: mode === 'seed' ? '#000' : '#fff' }}>Restore from Seed</button>
      </div>

      {error && <div style={{ color: 'red', marginTop: 16 }}>{error}</div>}

      {mode === 'username' && (
        <div style={{ marginTop: 24 }}>
          <input 
            placeholder="Your username" 
            value={username} 
            onChange={e => setUsername(e.target.value)}
            style={{ width: '100%', padding: 14, fontSize: 16, background: '#111', border: '1px solid #333' }} 
          />
          <button onClick={loginWithUsername} disabled={loading} className="btn-primary" style={{ marginTop: 12, width: '100%', padding: 14 }}>
            Login
          </button>
        </div>
      )}

      {mode === 'seed' && (
        <div style={{ marginTop: 24 }}>
          <textarea 
            placeholder="Enter your 24-word seed phrase separated by spaces..."
            value={seed}
            onChange={e => setSeed(e.target.value)}
            rows={4}
            style={{ width: '100%', padding: 14, fontSize: 15, background: '#111', border: '1px solid #333', fontFamily: 'monospace' }}
          />
          <button onClick={restoreWithSeed} disabled={loading} className="btn-primary" style={{ marginTop: 12, width: '100%', padding: 14 }}>
            Restore Wallet & Login
          </button>
          <div style={{ fontSize: 12, color: '#666', marginTop: 8 }}>
            Your seed never leaves your device. We only derive the addresses.
          </div>
        </div>
      )}

      <div style={{ marginTop: 32, textAlign: 'center' }}>
        <Link href="/auth/register">Don&apos;t have an account? Create one with wallet generation →</Link>
      </div>
    </div>
  )
}
