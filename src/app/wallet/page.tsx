'use client'

import React from 'react'
import Link from 'next/link'

export default function WalletDetail() {
  const stored = typeof window !== 'undefined' ? localStorage.getItem('2bnk-wallet') : null
  const wallet = stored ? JSON.parse(stored) : null

  return (
    <div style={{ maxWidth: 800, margin: '40px auto', padding: 20 }}>
      <h1>Your 2BNK Universal Wallet</h1>

      {!wallet && <div>No wallet found. <Link href="/auth/register">Create one now</Link></div>}

      {wallet && (
        <div style={{ marginTop: 24 }}>
          <div style={{ background: '#111', padding: 20, marginBottom: 16 }}>
            <strong>EVM Address</strong><br />
            {wallet.evmAddress}
          </div>
          <div style={{ background: '#111', padding: 20 }}>
            <strong>TON Address</strong><br />
            {wallet.tonAddress}
          </div>
        </div>
      )}

      <div style={{ marginTop: 32 }}>
        <Link href="/recovery" className="btn-primary">Manage Recovery Methods →</Link>
      </div>
    </div>
  )
}
