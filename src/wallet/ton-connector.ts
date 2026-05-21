import { Address, TonClient, WalletContractV4, internal } from '@ton/ton'
import { mnemonicToPrivateKey } from '@ton/crypto'

export class TONConnector {
  private client: TonClient
  private apiKey?: string

  constructor(apiKey?: string) {
    this.apiKey = apiKey
    this.client = new TonClient({
      endpoint: 'https://toncenter.com/api/v2/json-rpc',
      apiKey: this.apiKey
    })
  }

  async connect(): Promise<{ address: string; balance: bigint }> {
    const mnemonics = localStorage.getItem('ton-mnemonic')?.split(',') || []
    const keyPair = await mnemonicToPrivateKey(mnemonics)
    const wallet = WalletContractV4.create({ publicKey: keyPair.publicKey, workchain: 0 })
    
    const balance = await this.client.getBalance(wallet.address)
    return { address: wallet.address.toString(), balance }
  }

  async sendTransaction(tx: { to: string; amount: string; payload?: string }) {
    const mnemonics = localStorage.getItem('ton-mnemonic')?.split(',') || []
    const keyPair = await mnemonicToPrivateKey(mnemonics)
    const wallet = WalletContractV4.create({ publicKey: keyPair.publicKey, workchain: 0 })
    
    const contract = this.client.open(wallet)
    const seqno = await contract.getSeqno()
    
    await contract.sendTransfer({
      seqno,
      messages: [internal({
        to: Address.parse(tx.to),
        value: BigInt(tx.amount),
        body: tx.payload || ''
      })]
    })
  }
}