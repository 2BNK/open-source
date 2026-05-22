import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '2BNK - Multi-Chain Financial OS',
  description: 'Vault Architecture • Intent Engine • Cross-Chain Liquidity • World App & Telegram Ready',
  icons: {
    icon: '/logo.svg'
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-[#0a0a0a] text-white font-mono">
        <nav className="border-b border-[#1a1a1a] p-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div style={{ width: 32, height: 32 }}>
              {/* Small animated logo in nav */}
              <svg width="32" height="32" viewBox="0 0 200 200">
                <circle cx="100" cy="100" r="88" fill="none" stroke="#00ff88" strokeWidth="18" />
                <path d="M100 28 L162 58 L162 122 L100 152 L38 122 L38 58 Z" fill="none" stroke="#00ff88" strokeWidth="18" />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-[3px]">2BNK</span>
          </div>
          <div className="flex gap-6 text-sm">
            <a href="/dashboard" className="hover:text-[#00ff88]">Vaults</a>
            <a href="/wallet" className="hover:text-[#00ff88]">Wallet</a>
            <a href="/swap" className="hover:text-[#00ff88]">Quantum Swap</a>
            <a href="/security" className="hover:text-[#00ff88]">Security</a>
            <a href="/referrals" className="hover:text-[#00ff88]">Referrals</a>
            <a href="/auth/register" className="hover:text-[#00ff88]">Create Account</a>
            <a href="/auth/login" className="hover:text-[#00ff88]">Login</a>
            <a href="/recovery" className="hover:text-[#00ff88]">Recovery</a>
          </div>
          <a href="/auth/register" className="px-4 py-1.5 bg-[#00ff88] text-black rounded text-sm font-bold">Get Started</a>
        </nav>
        {children}
        <footer className="text-center text-xs text-gray-500 py-8 border-t border-[#1a1a1a]">
          2BNK Financial OS • 35 Pillars • 110+ Features • Secure by Design
        </footer>
      </body>
    </html>
  )
}
