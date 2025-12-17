// API Route para compra de destaque pago

import { NextRequest, NextResponse } from 'next/server'

// POST /api/spotlight/purchase - Comprar destaque
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { instructor_id, duration_hours, payment_method } = body

    // Validações
    if (!instructor_id || !duration_hours || !payment_method) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Validar duração (24, 72 ou 168 horas)
    const validDurations = [24, 72, 168]
    if (!validDurations.includes(duration_hours)) {
      return NextResponse.json(
        { error: 'Invalid duration' },
        { status: 400 }
      )
    }

    // Calcular preço baseado na duração
    const prices = {
      24: 19.90,
      72: 49.90,
      168: 89.90
    }
    const price = prices[duration_hours as keyof typeof prices]

    // TODO: Integração com Supabase
    // 1. Verificar se instrutor já tem destaque ativo
    // 2. Criar payment intent no gateway
    // 3. Criar registro de spotlight_purchase
    // 4. Retornar dados para processamento

    const now = new Date()
    const expiresAt = new Date(now.getTime() + duration_hours * 60 * 60 * 1000)

    const mockResponse = {
      spotlight_id: 'spot_123',
      payment_intent: {
        id: 'pi_spot_123',
        client_secret: 'pi_spot_123_secret_456',
        amount: Math.round(price * 100), // em centavos
        currency: 'brl',
        payment_method: payment_method
      },
      spotlight: {
        duration_hours: duration_hours,
        price: price,
        started_at: now.toISOString(),
        expires_at: expiresAt.toISOString()
      }
    }

    return NextResponse.json(mockResponse)
  } catch (error) {
    console.error('Error purchasing spotlight:', error)
    return NextResponse.json(
      { error: 'Failed to purchase spotlight' },
      { status: 500 }
    )
  }
}

// GET /api/spotlight/purchase?instructor_id=xxx - Buscar destaque ativo
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const instructor_id = searchParams.get('instructor_id')

    if (!instructor_id) {
      return NextResponse.json(
        { error: 'Missing instructor_id' },
        { status: 400 }
      )
    }

    // TODO: Buscar do Supabase
    // SELECT * FROM spotlight_purchases 
    // WHERE instructor_id = $1 
    // AND status = 'active' 
    // AND expires_at > NOW()
    // ORDER BY expires_at DESC 
    // LIMIT 1

    const mockResponse = {
      spotlight: null // ou objeto com dados do destaque ativo
    }

    return NextResponse.json(mockResponse)
  } catch (error) {
    console.error('Error fetching spotlight:', error)
    return NextResponse.json(
      { error: 'Failed to fetch spotlight' },
      { status: 500 }
    )
  }
}
