import { NextResponse } from 'next/server'

// GET /api/chat/conversations - Listar conversas
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    const userType = searchParams.get('userType') // 'instructor' ou 'student'

    if (!userId || !userType) {
      return NextResponse.json(
        { error: 'userId e userType são obrigatórios' },
        { status: 400 }
      )
    }

    // TODO: Buscar do banco de dados
    const conversations = [
      {
        id: '1',
        studentId: 'student-1',
        instructorId: 'instructor-1',
        studentName: 'Maria Silva',
        instructorName: 'João Instrutor',
        lastMessage: 'Obrigada pela aula!',
        lastMessageAt: '2024-01-22T10:30:00Z',
        unreadCount: 0,
        isActive: true
      }
    ]

    return NextResponse.json({ conversations })
  } catch (error) {
    console.error('Erro ao buscar conversas:', error)
    return NextResponse.json(
      { error: 'Erro ao buscar conversas' },
      { status: 500 }
    )
  }
}

// POST /api/chat/conversations - Criar nova conversa
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { studentId, instructorId } = body

    if (!studentId || !instructorId) {
      return NextResponse.json(
        { error: 'studentId e instructorId são obrigatórios' },
        { status: 400 }
      )
    }

    // TODO: Verificar se conversa já existe
    // TODO: Criar conversa no banco de dados

    const conversation = {
      id: 'conv-' + Date.now(),
      studentId,
      instructorId,
      lastMessageAt: new Date().toISOString(),
      isActive: true,
      createdAt: new Date().toISOString()
    }

    return NextResponse.json({
      success: true,
      conversation
    })
  } catch (error) {
    console.error('Erro ao criar conversa:', error)
    return NextResponse.json(
      { error: 'Erro ao criar conversa' },
      { status: 500 }
    )
  }
}
