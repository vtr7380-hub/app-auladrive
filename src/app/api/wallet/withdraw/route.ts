import { NextResponse } from 'next/server'

// POST /api/wallet/withdraw - Solicitar saque
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { instructorId, amount, pixKey, pixKeyType } = body

    // Validações
    if (!instructorId || !amount || !pixKey || !pixKeyType) {
      return NextResponse.json(
        { error: 'Todos os campos são obrigatórios' },
        { status: 400 }
      )
    }

    if (amount <= 0) {
      return NextResponse.json(
        { error: 'Valor deve ser maior que zero' },
        { status: 400 }
      )
    }

    // TODO: Validar saldo disponível
    // TODO: Validar chave PIX
    // TODO: Criar registro de saque no banco
    // TODO: Processar saque via gateway de pagamento
    // TODO: Atualizar saldo da carteira
    // TODO: Criar transação de débito
    // TODO: Enviar notificação

    const withdrawal = {
      id: 'withdrawal-' + Date.now(),
      instructorId,
      amount,
      pixKey,
      pixKeyType,
      status: 'pending',
      requestedAt: new Date().toISOString()
    }

    return NextResponse.json({
      success: true,
      withdrawal,
      message: 'Saque solicitado com sucesso. Processamento em até 2 horas úteis.'
    })
  } catch (error) {
    console.error('Erro ao solicitar saque:', error)
    return NextResponse.json(
      { error: 'Erro ao processar solicitação de saque' },
      { status: 500 }
    )
  }
}

// GET /api/wallet/withdraw - Listar saques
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
    const withdrawals = [
      {
        id: '1',
        instructorId,
        amount: 500.00,
        pixKey: '***.***.***-12',
        pixKeyType: 'cpf',
        status: 'completed',
        requestedAt: '2024-01-19T16:45:00Z',
        processedAt: '2024-01-19T17:00:00Z',
        completedAt: '2024-01-19T17:30:00Z'
      }
    ]

    return NextResponse.json({ withdrawals })
  } catch (error) {
    console.error('Erro ao buscar saques:', error)
    return NextResponse.json(
      { error: 'Erro ao buscar histórico de saques' },
      { status: 500 }
    )
  }
}
