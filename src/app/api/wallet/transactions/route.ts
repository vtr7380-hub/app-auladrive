import { NextResponse } from 'next/server'

// GET /api/wallet/transactions - Listar transações
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const instructorId = searchParams.get('instructorId')
    const period = searchParams.get('period') || '30' // dias
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '50')

    if (!instructorId) {
      return NextResponse.json(
        { error: 'instructorId é obrigatório' },
        { status: 400 }
      )
    }

    // TODO: Buscar do banco de dados com paginação
    const transactions = [
      {
        id: '1',
        instructorId,
        transactionType: 'credit',
        amount: 108.00,
        balanceAfter: 2450.80,
        description: 'Aula com Maria Silva',
        lessonId: 'lesson-1',
        paymentId: 'payment-1',
        metadata: {
          grossAmount: 120.00,
          platformFee: 12.00,
          studentName: 'Maria Silva'
        },
        createdAt: '2024-01-20T14:30:00Z'
      },
      {
        id: '2',
        instructorId,
        transactionType: 'debit',
        amount: -500.00,
        balanceAfter: 2342.80,
        description: 'Saque via PIX',
        withdrawalId: 'withdrawal-1',
        metadata: {
          pixKey: '***.***.***-12',
          pixKeyType: 'cpf'
        },
        createdAt: '2024-01-19T16:45:00Z'
      }
    ]

    const stats = {
      grossEarnings: 3240.00,
      platformFee: 324.00,
      netEarnings: 2916.00,
      totalLessons: 28,
      averagePerLesson: 104.14
    }

    return NextResponse.json({
      transactions,
      stats,
      pagination: {
        page,
        limit,
        total: transactions.length,
        totalPages: Math.ceil(transactions.length / limit)
      }
    })
  } catch (error) {
    console.error('Erro ao buscar transações:', error)
    return NextResponse.json(
      { error: 'Erro ao buscar transações' },
      { status: 500 }
    )
  }
}
