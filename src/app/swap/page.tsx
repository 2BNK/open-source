'use client'

import React, { useState } from 'react'

export default function QuantumSwap() {
  const [fromToken, setFrom] = useState('USDT')
  const [toToken, setTo] = useState('TON')
  const [amount, setAmount] = useState('100')
  const [result, setResult] = useState<any>(null)

  const executeSwap = async () => {
    const res = await fetch('http://localhost:3001/api/v1/swap', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fromToken, toToken, amount: parseFloat(amount) * 1e18, user: 'demo' })
    })
    const data = await res.json()
    setResult(data)
  }

  return (
    <div className="max-w-xl mx-auto p-8">
      <h1 className="text-4xl mb-8">Quantum Swap Engine</h1>

      <div className="bg-[#111] p-8 border border-[#222] space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-xs mb-1 text-gray-400">FROM</div>
            <input value={fromToken} onChange={e => setFrom(e.target.value)} className="bg-black border border-[#333] p-3 w-full" />
          </div>
          <div>
            <div className="text-xs mb-1 text-gray-400">TO</div>
            <input value={toToken} onChange={e => setTo(e.target.value)} className="bg-black border border-[#333] p-3 w-full" />
          </div>
        </div>

        <div>
          <div className="text-xs mb-1 text-gray-400">AMOUNT</div>
          <input value={amount} onChange={e => setAmount(e.target.value)} className="bg-black border border-[#333] p-3 w-full text-2xl" />
        </div>

        <button onClick={executeSwap} className="btn-primary w-full py-4 text-lg">EXECUTE ATOMIC SWAP</button>
      </div>

      {result && (
        <pre className="mt-6 bg-black p-4 text-xs overflow-auto border border-[#222]">{JSON.stringify(result, null, 2)}</pre>
      )}

      <div className="mt-6 text-xs text-gray-500">Powered by Liquidity Ocean + Multi-DEX routing • Slippage minimized</div>
    </div>
  )
}
