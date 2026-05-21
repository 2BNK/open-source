export class Wallet {
  private address: string
  private chain: 'ton' | 'evm' | 'bsc'

  constructor(chain: 'ton' | 'evm' | 'bsc', address: string) {
    this.chain = chain
    this.address = address
  }

  getAddress(): string {
    return this.address
  }

  getChain(): string {
    return this.chain
  }
}