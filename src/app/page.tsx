'use client'

import React from 'react'
import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <div className="flex flex-col items-center justify-center px-6 pt-20 pb-16 text-center">
        <div className="logo-container mb-8">
          <svg viewBox="0 0 200 200" className="logo-svg logo-breathing" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Outer ring */}
            <circle cx="100" cy="100" r="85" stroke="#00ff88" strokeWidth="3" className="logo-path" />
            {/* Inner hexagon representing vault layers */}
            <path d="M100 30 L155 60 L155 120 L100 150 L45 120 L45 60 Z" stroke="#00ff88" strokeWidth="3" className="logo-path" />
            {/* Central 2 */}
            <text x="100" y="115" textAnchor="middle" fill="#00ff88" fontSize="72" fontWeight="900" fontFamily="monospace">2</text>
            {/* Orbit lines for quantum routing */}
            <circle cx="100" cy="100" r="55" stroke="#00ff88" strokeWidth="1.5" opacity="0.4" className="logo-path" />
          </svg>
        </div>

        <h1 className="text-7xl font-bold tracking-[-3px] mb-3">2BNK</h1>
        <p className="text-2xl text-[#00ff88] mb-4 tracking-[4px]">MULTI-CHAIN FINANCIAL OS</p>
        
        <p className="max-w-md text-gray-400 mb-10">
          35 Pillars. 110+ Features.<br />
          Vault Architecture • Intent Engine • Quantum Routing • World App + Telegram Ready
        </p>

        <div className="flex gap-4">
          <Link href="/dashboard" className="btn-primary px-8 py-3 text-lg">Enter Vaults</Link>
          <Link href="/swap" className="border border-[#00ff88] px-8 py-3 rounded text-[#00ff88] hover:bg-[#00ff88] hover:text-black transition">Quantum Swap</Link>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-6xl mx-auto px-6 pb-24 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: 'Vault Architecture', desc: 'Isolated sandboxes, auto-discovered tokens, cold storage, biometric MPC shredding' },
          { title: 'Outcome-Based Intent', desc: 'Speak in natural language. 2BNK executes optimal capital allocation across chains.' },
          { title: 'Quantum Routing', desc: 'Mempool interception, atomic gas conversion, polymorphic self-healing security layer' },
          { title: 'Liquidity Ocean', desc: 'Unified multi-chain balance, split-second multi-DEX routing with minimal slippage' },
          { title: 'Cross-Platform Ready', desc: 'Telegram Mini App • World App MiniKit • Native Desktop & Mobile' },
          { title: 'Revenue & Treasury', desc: 'Multi-layer yield vaults, 4-of-7 founder multisig, viral referral & 357% appreciation' }
        ].map((f, i) => (
          <div key={i} className="bg-[#111] border border-[#222] p-6 rounded hover:border-[#00ff88] transition">
            <div className="text-[#00ff88] text-sm mb-2 tracking-widest">PILLAR {i + 1}</div>
            <div className="font-bold text-lg mb-2">{f.title}</div>
            <div className="text-gray-400 text-sm">{f.desc}</div>
          </div>
        ))}
      </div>

      {/* Quick Links */}
      <div className="text-center pb-16">
        <div className="text-xs tracking-[2px] text-gray-500 mb-3">INTEGRATIONS</div>
        <div className="flex justify-center gap-8 text-sm">
          <Link href="/telegram" className="hover:text-[#00ff88]">Telegram Mini App →</Link>
          <Link href="/world" className="hover:text-[#00ff88]">World App (WLD / ORO) →</Link>
        </div>
      </div>
    </main>
  )
}
