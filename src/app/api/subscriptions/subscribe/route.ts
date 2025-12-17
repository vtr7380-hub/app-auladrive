// API Route para criar/atualizar assinatura de instrutor

import { NextRequest, NextResponse } from 'next/server'

// POST /api/subscriptions/subscribe - Criar nova assinatura
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { instructor_id, plan_id, payment_method } = body

    // Validações
    if (!instructor_id || !plan_id || !payment_method) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // TODO: Integração com Supabase
    // 1. Buscar plano selecionado
    // 2. Criar payment intent no gateway (Stripe/Mercado Pago)
    // 3. Criar registro de assinatura
    // 4. Retornar dados para processamento do pagamento

    const mockResponse = {
      subscription_id: 'sub_123',
      payment_intent: {
        id: 'pi_123',
        client_secret: 'pi_123_secret_456',
        amount: 4990, // em centavos
        currency: 'brl',
        payment_method: payment_method
      },
      plan: {
        name: 'Pro',
        price: 49.90
      }
    }

    return NextResponse.json(mockResponse)
  } catch (error) {
    console.error('Error creating subscription:', error)
    return NextResponse.json(
      { error: 'Failed to create subscription' },
      { status: 500 }
    )
  }
}

// PATCH /api/subscriptions/subscribe - Atualizar assinatura existente
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json()
    const { subscription_id, new_plan_id, action } = body

    // action pode ser: 'upgrade', 'downgrade', 'cancel', 'reactivate'

    if (!subscription_id || !action) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // TODO: Integração com Supabase
    // 1. Buscar assinatura atual
    // 2. Processar ação (upgrade, downgrade, cancelamento)
    // 3. Calcular valores proporcionais se necessário
    // 4. Atualizar registro

    const mockResponse = {
      subscription_id: subscription_id,
      status: 'active',
      message: 'Subscription updated successfully'
    }

    return NextResponse.json(mockResponse)
  } catch (error) {
    console.error('Error updating subscription:', error)
    return NextResponse.json(
      { error: 'Failed to update subscription' },
      { status: 500 }
    )
  }
}
