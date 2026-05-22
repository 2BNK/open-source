'use client'

import React, { useState } from 'react'
import { HDWalletManager } from '../wallet/hd-wallet'

export default function Recovery() {
  const [seed, setSeed] = useState('')
  const [methods, setMethods] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  const manager = new HDWalletManager()

  const exportSeed = () => {
    const phrase = manager.exportSeedPhrase()
    if (phrase) {
      setSeed(phrase)
    } else {
      alert('No wallet loaded. Please login or register first.')
    }
  }

  const setupBiometric = async () => {
    setLoading(true)
    const result = await manager.setupRecoveryMethods('current-user', {
      heartbeat: 'user-heartbeat-sample',
      voiceprint: 'user-voice-sample'
    })
    setMethods(result)
    setLoading(false)
  }

  return (
    <div style={{ maxWidth: 700, margin: '40px auto', padding: 20 }}>
      <h1>Wallet Recovery & Security</h1>

      <div style={{ marginTop: 32 }}>
        <button onClick={exportSeed} className="btn-primary">Show my Seed Phrase (for backup)</button>
        {seed && <pre style={{ marginTop: 12, background: '#111', padding: 16, fontSize: 14 }}>{seed}</pre>}
      </div>

      <div style={{ marginTop: 40 }}>
        <h3>Additional Recovery Layers</h3>
        <button onClick={setupBiometric} disabled={loading} style={{ padding: 12 }}>
          {loading ? 'Registering biometric shards...' : 'Setup Biometric MPC Recovery'}
        </button>

        {methods.length > 0 && (
          <div style={{ marginTop: 16 }}>
            {methods.map((m, i) => <div key={i} style={{ padding: 8, border: '1px solid #222' }}>{m.type}: {m.configured ? 'Active' : 'Not set'}</div>)}
          </div>
        )}
      </div>

      <div style={{ marginTop: 40, fontSize: 13, color: '#666' }}>
        Social recovery and hardware key support coming in the next release.
      </div>
    </div>
  )
}
