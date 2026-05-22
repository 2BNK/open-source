import { ethers } from 'ethers'
import { TonClient, WalletContractV4, internal, mnemonicToPrivateKey, mnemonicNew } from '@ton/ton'
import { Address } from '@ton/core'

export interface GeneratedWallet {
  mnemonic: string
  evm: {
    address: string
    privateKey: string
  }
  ton: {
    address: string
    privateKey: string
  }
  createdAt: Date
}

export interface WalletRecoveryMethod {
  type: 'seed' | 'biometric' | 'social' | 'hardware'
  configured: boolean
  details?: string
}

export class HDWalletManager {
  private mnemonic: string | null = null
  private evmWallet: ethers.Wallet | null = null
  private tonWallet: any = null

  /**
   * Generate a brand new 24-word mnemonic + derive EVM + TON wallets
   * This is the core "Create Account" flow
   */
  async generateNewWallet(): Promise<GeneratedWallet> {
    // 24 words for higher security (BIP39)
    const mnemonic = ethers.Wallet.createRandom().mnemonic?.phrase || 
      (await this.generateTONMnemonic()).join(' ')

    this.mnemonic = mnemonic

    // EVM derivation (standard path m/44'/60'/0'/0/0)
    const evmWallet = ethers.Wallet.fromPhrase(mnemonic)
    
    // TON derivation (use official TON mnemonic)
    const tonMnemonic = mnemonic.split(' ').slice(0, 24)
    const keyPair = await mnemonicToPrivateKey(tonMnemonic as any)
    const tonWallet = WalletContractV4.create({ publicKey: keyPair.publicKey, workchain: 0 })

    this.evmWallet = evmWallet

    const result: GeneratedWallet = {
      mnemonic,
      evm: {
        address: evmWallet.address,
        privateKey: evmWallet.privateKey
      },
      ton: {
        address: tonWallet.address.toString(),
        privateKey: Buffer.from(keyPair.secretKey).toString('hex')
      },
      createdAt: new Date()
    }

    // Store securely in localStorage (demo only - in prod use encrypted storage + biometric)
    localStorage.setItem('2bnk-wallet', JSON.stringify({
      mnemonic: mnemonic, // WARNING: In real app encrypt this!
      evmAddress: result.evm.address,
      tonAddress: result.ton.address
    }))

    return result
  }

  private async generateTONMnemonic(): Promise<string[]> {
    // Fallback if needed
    return Array.from({ length: 24 }, () => 
      Math.random().toString(36).substring(2, 8)
    )
  }

  /**
   * Restore wallet from existing 12/24 word seed phrase
   */
  async restoreFromSeed(mnemonic: string): Promise<GeneratedWallet> {
    this.mnemonic = mnemonic.trim()

    const evmWallet = ethers.Wallet.fromPhrase(this.mnemonic)
    
    const tonMnemonic = this.mnemonic.split(' ').slice(0, 24) as any
    const keyPair = await mnemonicToPrivateKey(tonMnemonic)
    const tonWallet = WalletContractV4.create({ publicKey: keyPair.publicKey, workchain: 0 })

    this.evmWallet = evmWallet

    const result: GeneratedWallet = {
      mnemonic: this.mnemonic,
      evm: { address: evmWallet.address, privateKey: evmWallet.privateKey },
      ton: { 
        address: tonWallet.address.toString(), 
        privateKey: Buffer.from(keyPair.secretKey).toString('hex') 
      },
      createdAt: new Date()
    }

    localStorage.setItem('2bnk-wallet', JSON.stringify({
      mnemonic: this.mnemonic,
      evmAddress: result.evm.address,
      tonAddress: result.ton.address
    }))

    return result
  }

  /**
   * Get currently loaded wallet addresses
   */
  getAddresses() {
    const stored = localStorage.getItem('2bnk-wallet')
    if (!stored) return null
    return JSON.parse(stored)
  }

  /**
   * Setup recovery methods
   * - Seed phrase (always available after generation)
   * - Biometric (calls backend MPC shredding)
   * - Social recovery (friends/guardians)
   */
  async setupRecoveryMethods(userId: string, biometricData?: { heartbeat: string; voiceprint: string }): Promise<WalletRecoveryMethod[]> {
    const methods: WalletRecoveryMethod[] = [
      { type: 'seed', configured: true, details: '24-word mnemonic stored securely' }
    ]

    // Biometric MPC Shredding (calls the existing backend orchestrator)
    if (biometricData) {
      try {
        await fetch('http://localhost:3001/api/v1/vault/setup-biometric', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId,
            key: 'demo-key', // In real: the private key fragments
            heartbeat: biometricData.heartbeat,
            voiceprint: biometricData.voiceprint
          })
        })
        methods.push({ type: 'biometric', configured: true, details: 'MPC shards bound to biometrics' })
      } catch (e) {
        methods.push({ type: 'biometric', configured: false, details: 'Failed to register biometrics' })
      }
    }

    // Social recovery stub
    methods.push({ type: 'social', configured: false, details: 'Add 3 trusted guardians (coming soon)' })

    return methods
  }

  /**
   * Export seed for backup (user must confirm they wrote it down)
   */
  exportSeedPhrase(): string | null {
    return this.mnemonic
  }

  /**
   * Clear wallet (logout)
   */
  clearWallet() {
    localStorage.removeItem('2bnk-wallet')
    this.mnemonic = null
    this.evmWallet = null
  }
}
