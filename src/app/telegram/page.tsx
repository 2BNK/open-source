'use client'

import React from 'react'

export default function TelegramMiniApp() {
  const [msg, setMsg] = React.useState('')

  const sendQuickReply = async () => {
    const res = await fetch('http://localhost:3001/api/v1/telegram/quick-reply', {
      method: 'POST',
      body: JSON.stringify({
        buttons: [
          { text: 'Balance', callbackData: 'bal' },
          { text: 'Swap', callbackData: 'swap' },
          { text: 'Yield', callbackData: 'yield' }
        ]
      })
    })
    const data = await res.json()
    setMsg(JSON.stringify(data))
  }

  return (
    <div className="max-w-lg mx-auto p-8">
      <h1 className="text-4xl mb-4">Telegram Mini App Cockpit</h1>
      <p className="text-gray-400 mb-8">Zero-latency inline keyboard navigation + background handshaking</p>

      <button onClick={sendQuickReply} className="btn-primary w-full py-4">Open Quick Reply Keyboard</button>

      {msg && <pre className="mt-6 text-xs bg-black p-4 border border-[#222]">{msg}</pre>}

      <div className="mt-8 text-xs text-gray-500">Connect via @2BNKbot • Fully compliant with Telegram Bot API</div>
    </div>
  )
}
