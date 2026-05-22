import { Wallet } from './wallet'
import { TONConnector } from './ton-connector'
import { EVMWallet } from './evm-wallet'

export class WalletSDK {
  private ton: TONConnector
  private evm: EVMWallet

  constructor(config: { tonApiKey?: string; rpcUrl?: string }) {
    this.ton = new TONConnector(config.tonApiKey)
    this.evm = new EVMWallet(config.rpcUrl)
  }

  async connect(walletType: 'ton' | 'evm') {
    if (walletType === 'ton') return this.ton.connect()
    return this.evm.connect()
  }

  async sendTransaction(chain: 'ton' | 'evm', tx: any) {
    if (chain === 'ton') return this.ton.sendTransaction(tx)
    return this.evm.sendTransaction(tx)
  }
}

export { Wallet }
export { TONConnector }
export { EVMWallet }
export { HDWalletManager, type GeneratedWallet, type WalletRecoveryMethod } from './hd-wallet'