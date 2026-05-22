'use client'

import React, { useState } from 'react'
import { HDWalletManager, type GeneratedWallet } from '../../wallet/hd-wallet'
import Link from 'next/link'

export default function Register() {
  const [step, setStep] = useState<'form' | 'generating' | 'seed' | 'recovery' | 'done'>('form')
  const [username, setUsername] = useState('')
  const [wallet, setWallet] = useState<GeneratedWallet | null>(null)
  const [confirmedSeed, setConfirmedSeed] = useState(false)
  const [recoveryMethods, setRecoveryMethods] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const walletManager = new HDWalletManager()

  const createAccount = async () => {
    if (!username.trim()) {
      setError('Please choose a username')
      return
    }

    setLoading(true)
    setError('')
    setStep('generating')

    try {
      // 1. Create account on backend
      const res = await fetch('http://localhost:3001/api/v1/wallet/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username })
      })
      const accountData = await res.json()

      // 2. Generate real HD wallet (EVM + TON)
      const newWallet = await walletManager.generateNewWallet()
      setWallet(newWallet)

      // 3. Show seed phrase step
      setStep('seed')
    } catch (e) {
      setError('Failed to create account. Is the backend running on :3001?')
      setStep('form')
    } finally {
      setLoading(false)
    }
  }

  const proceedToRecovery = async () => {
    if (!confirmedSeed || !wallet) return

    setStep('recovery')
    setLoading(true)

    try {
      // Setup recovery methods (seed is already there, try biometric)
      const methods = await walletManager.setupRecoveryMethods(
        `user-${username}`,
        { heartbeat: 'demo-heartbeat', voiceprint: 'demo-voice' }
      )
      setRecoveryMethods(methods)
    } catch (e) {
      console.error(e)
    }
    setLoading(false)
  }

  const finish = () => {
    setStep('done')
    // In real app redirect to /dashboard with wallet connected
    setTimeout(() => {
      window.location.href = '/dashboard'
    }, 1500)
  }

  return (
    <div style={{ maxWidth: '720px', margin: '40px auto', padding: '20px' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: 8 }}>Create 2BNK Account</h1>
      <p style={{ color: '#888', marginBottom: 32 }}>Generate your universal multi-chain wallet + set up recovery</p>

      {error && <div style={{ color: 'red', marginBottom: 16 }}>{error}</div>}

      {/* Step 1: Username */}
      {step === 'form' && (
        <div>
          <input
            type="text"
            placeholder="Choose username (e.g. kay)"
            value={username}
            onChange={e => setUsername(e.target.value)}
            style={{ width: '100%', padding: 16, fontSize: 18, background: '#111', border: '1px solid #333', color: 'white' }}
          />
          <button 
            onClick={createAccount} 
            disabled={loading}
            className="btn-primary" 
            style={{ marginTop: 16, width: '100%', padding: 16, fontSize: 18 }}
          >
            {loading ? 'Creating your vault...' : 'Generate Wallet & Create Account'}
          </button>
          <p style={{ fontSize: 12, color: '#666', marginTop: 12 }}>
            This will generate a 24-word seed + EVM + TON addresses on your device.
          </p>
        </div>
      )}

      {/* Generating */}
      {step === 'generating' && (
        <div style={{ textAlign: 'center', padding: 60 }}>
          <div style={{ fontSize: 48, marginBottom: 20 }}>⚡</div>
          <div>Generating quantum-resistant HD wallet...</div>
          <div style={{ fontSize: 12, color: '#666', marginTop: 8 }}>Deriving keys for Ethereum, TON, BSC and more</div>
        </div>
      )}

      {/* Critical: Show Seed Phrase */}
      {step === 'seed' && wallet && (
        <div>
          <div style={{ background: '#330000', padding: 20, border: '2px solid #ff4444', marginBottom: 24 }}>
            <strong style={{ color: '#ff4444' }}>⚠️ WRITE THIS DOWN. THIS IS THE ONLY WAY TO RECOVER YOUR WALLET.</strong>
            <div style={{ marginTop: 16, fontFamily: 'monospace', fontSize: 15, lineHeight: 1.6, background: '#000', padding: 16 }}>
              {wallet.mnemonic}
            </div>
          </div>

          <label style={{ display: 'block', marginBottom: 12 }}>
            <input 
              type="checkbox" 
              checked={confirmedSeed} 
              onChange={e => setConfirmedSeed(e.target.checked)} 
            /> I have written down my 24-word seed phrase in a safe place and understand that if I lose it, I lose access to my funds forever.
          </label>

          <button 
            onClick={proceedToRecovery} 
            disabled={!confirmedSeed}
            className="btn-primary" 
            style={{ width: '100%', padding: 16, opacity: confirmedSeed ? 1 : 0.5 }}
          >
            I have saved my seed → Continue to Recovery Setup
          </button>
        </div>
      )}

      {/* Recovery Setup */}
      {step === 'recovery' && (
        <div>
          <h3>Recovery Methods</h3>
          <p style={{ color: '#888' }}>Your seed is your master key. We also set up additional recovery layers.</p>

          <div style={{ marginTop: 24 }}>
            {recoveryMethods.length > 0 ? (
              recoveryMethods.map((m, i) => (
                <div key={i} style={{ padding: 12, background: '#111', marginBottom: 8, border: '1px solid #222' }}>
                  <strong>{m.type.toUpperCase()}</strong> — {m.configured ? '✅ Active' : 'Pending'}<br />
                  <span style={{ fontSize: 13, color: '#888' }}>{m.details}</span>
                </div>
              ))
            ) : (
              <div>Setting up biometric MPC shards...</div>
            )}
          </div>

          <button onClick={finish} className="btn-primary" style={{ marginTop: 24, width: '100%', padding: 16 }}>
            Finish & Enter 2BNK
          </button>
        </div>
      )}

      {step === 'done' && <div style={{ textAlign: 'center', padding: 60 }}>Welcome to 2BNK! Redirecting to your vaults...</div>}

      <div style={{ marginTop: 40, fontSize: 13 }}>
        <Link href="/auth/login">Already have an account? Login</Link>
      </div>
    </div>
  )
}
