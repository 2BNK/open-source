'use client'

import React from 'react'

export default function WorldApp() {
  const [verified, setVerified] = React.useState(false)

  const verify = async () => {
    const res = await fetch('http://localhost:3001/api/v1/world/verify', {
      method: 'POST',
      body: JSON.stringify({
        proof: { nullifierHash: '0x' + 'a'.repeat(64), merkleRoot: '0x00', proof: ['0x01'], verificationLevel: 'orb' }
      })
    })
    const data = await res.json()
    setVerified(data.verified)
  }

  return (
    <div className="max-w-lg mx-auto p-8">
      <h1 className="text-4xl mb-2">World App Integration</h1>
      <p className="text-[#00ff88] mb-8">WorldID Sybil prevention • uAssets • WLD / ORO vault</p>

      <button onClick={verify} className="btn-primary w-full py-4">Verify with World ID (Orb)</button>

      {verified && (
        <div className="mt-8 p-6 bg-[#111] border border-[#00ff88]">
          Human verified ✓<br />
          You now have access to 1000 TON/WLD daily limits and full uAsset registry.
        </div>
      )}

      <div className="text-xs mt-8 text-gray-500">24 tokens supported including WLD, ORO, 21 wrapped uAssets (uBTC, uETH, uSOL...)</div>
    </div>
  )
}
