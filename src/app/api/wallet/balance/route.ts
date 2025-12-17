import { NextResponse } from 'next/server'

// GET /api/wallet/balance - Obter saldo da carteira
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const instructorId = searchParams.get('instructorId')

    if (!instructorId) {
      return NextResponse.json(
        { error: 'instructorId é obrigatório' },
        { status: 400 }
      )
    }

    // TODO: Buscar do banco de dados
    const walletData = {
      instructorId,
      availableBalance: 2450.80,
      pendingBalance: 890.50,
      totalEarned: 15680.30,
      totalWithdrawn: 12339.00,
      lastWithdrawalAt: '2024-01-15T10:30:00Z'
    }

    return NextResponse.json(walletData)
  } catch (error) {
    console.error('Erro ao buscar saldo:', error)
    return NextResponse.json(
      { error: 'Erro ao buscar saldo da carteira' },
      { status: 500 }
    )
  }
}
