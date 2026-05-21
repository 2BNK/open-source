import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  return NextResponse.json({
    name: '2BNK Wallet API',
    version: '1.0.0',
    status: 'operational'
  })
}