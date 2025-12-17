// API Routes para gerenciamento de planos e assinaturas

import { NextRequest, NextResponse } from 'next/server'

// GET /api/subscriptions/plans - Listar todos os planos disponíveis
export async function GET() {
  try {
    // TODO: Buscar do Supabase
    const plans = [
      {
        id: '1',
        name: 'Básico',
        slug: 'basico',
        price_monthly: 0,
        max_weekly_hours: 20,
        max_simultaneous_students: 5,
        visibility_boost: 1,
        search_priority: 0,
        features: [
          'Perfil básico',
          'Até 20h/semana',
          'Até 5 alunos simultâneos'
        ],
        is_active: true
      },
      {
        id: '2',
        name: 'Pro',
        slug: 'pro',
        price_monthly: 49.90,
        max_weekly_hours: 40,
        max_simultaneous_students: 15,
        visibility_boost: 2,
        search_priority: 50,
        features: [
          'Perfil destacado',
          'Até 40h/semana',
          'Até 15 alunos simultâneos',
          'Badge Pro',
          'Aparece 2x mais nas buscas'
        ],
        is_active: true
      },
      {
        id: '3',
        name: 'Premium',
        slug: 'premium',
        price_monthly: 99.90,
        max_weekly_hours: 999,
        max_simultaneous_students: 999,
        visibility_boost: 3,
        search_priority: 100,
        features: [
          'Perfil premium',
          'Horários ilimitados',
          'Alunos ilimitados',
          'Badge Premium',
          'Aparece 3x mais nas buscas',
          'Suporte prioritário'
        ],
        is_active: true
      }
    ]

    return NextResponse.json({ plans })
  } catch (error) {
    console.error('Error fetching plans:', error)
    return NextResponse.json(
      { error: 'Failed to fetch plans' },
      { status: 500 }
    )
  }
}
