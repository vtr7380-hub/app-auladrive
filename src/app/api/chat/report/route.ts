import { NextResponse } from 'next/server'

// POST /api/chat/report - Denunciar usuário/mensagem
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { reporterId, reportedUserId, conversationId, messageId, reason, description } = body

    if (!reporterId || !reportedUserId || !conversationId || !reason) {
      return NextResponse.json(
        { error: 'Campos obrigatórios faltando' },
        { status: 400 }
      )
    }

    // TODO: Salvar denúncia no banco
    // TODO: Notificar admin
    // TODO: Se múltiplas denúncias, bloquear usuário automaticamente

    const report = {
      id: 'report-' + Date.now(),
      reporterId,
      reportedUserId,
      conversationId,
      messageId,
      reason,
      description,
      status: 'pending',
      createdAt: new Date().toISOString()
    }

    return NextResponse.json({
      success: true,
      report,
      message: 'Denúncia registrada. Nossa equipe irá analisar em breve.'
    })
  } catch (error) {
    console.error('Erro ao registrar denúncia:', error)
    return NextResponse.json(
      { error: 'Erro ao registrar denúncia' },
      { status: 500 }
    )
  }
}
