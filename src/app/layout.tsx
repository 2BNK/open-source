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
            <div className="w-8 h-8 bg-[#00ff88] rounded-full flex items-center justify-center text-black font-bold">2</div>
            <span className="text-xl font-bold tracking-[3px]">2BNK</span>
          </div>
          <div className="flex gap-6 text-sm">
            <a href="/dashboard" className="hover:text-[#00ff88]">Vaults</a>
            <a href="/wallet" className="hover:text-[#00ff88]">Wallet</a>
            <a href="/swap" className="hover:text-[#00ff88]">Quantum Swap</a>
            <a href="/security" className="hover:text-[#00ff88]">Security</a>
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
