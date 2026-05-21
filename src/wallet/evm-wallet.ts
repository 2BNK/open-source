import { ethers } from 'ethers'

export class EVMWallet {
  private provider: ethers.JsonRpcProvider
  private signer?: ethers.JsonRpcSigner

  constructor(rpcUrl?: string) {
    this.provider = new ethers.JsonRpcProvider(rpcUrl || 'https://ethereum.publicnode.com')
  }

  async connect(): Promise<{ address: string; balance: bigint }> {
    if (typeof window === 'undefined' || !window.ethereum) {
      throw new Error('MetaMask not installed')
    }
    
    const provider = new ethers.BrowserProvider(window.ethereum)
    const signer = await provider.getSigner()
    const address = await signer.getAddress()
    const balance = await provider.getBalance(address)
    
    this.signer = signer
    return { address, balance }
  }

  async sendTransaction(tx: { to: string; value: string; data?: string }) {
    if (!this.signer) throw new Error('Wallet not connected')
    
    return await this.signer.sendTransaction({
      to: tx.to,
      value: ethers.parseEther(tx.value),
      data: tx.data
    })
  }
}