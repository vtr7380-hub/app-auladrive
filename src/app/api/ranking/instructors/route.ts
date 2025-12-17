// API Route para ranking de instrutores

import { NextRequest, NextResponse } from 'next/server'

// GET /api/ranking/instructors - Listar ranking de instrutores
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const limit = parseInt(searchParams.get('limit') || '50')
    const offset = parseInt(searchParams.get('offset') || '0')
    const category = searchParams.get('category') // 'A' ou 'B'
    const location = searchParams.get('location')

    // TODO: Buscar do Supabase com ordenação por ranking
    // SELECT i.*, u.full_name, u.photo_url, sp.name as plan_name,
    //        CASE WHEN spot.status = 'active' AND spot.expires_at > NOW() 
    //        THEN true ELSE false END as has_spotlight
    // FROM instructors i
    // JOIN users u ON i.id = u.id
    // LEFT JOIN instructor_subscriptions isub ON i.id = isub.instructor_id AND isub.status = 'active'
    // LEFT JOIN subscription_plans sp ON isub.plan_id = sp.id
    // LEFT JOIN spotlight_purchases spot ON i.id = spot.instructor_id AND spot.status = 'active'
    // WHERE i.status = 'approved'
    // ORDER BY 
    //   CASE WHEN spot.status = 'active' THEN 0 ELSE 1 END, -- Destaque primeiro
    //   sp.search_priority DESC NULLS LAST, -- Depois por plano
    //   i.ranking_position ASC NULLS LAST -- Depois por ranking
    // LIMIT $1 OFFSET $2

    const mockInstructors = [
      {
        id: '1',
        full_name: 'João Silva',
        photo_url: null,
        rating_average: 4.9,
        total_reviews: 127,
        total_lessons: 342,
        engagement_score: 95,
        ranking_position: 1,
        teaching_category: ['B'],
        price_per_hour: 100,
        base_location: 'Vila Mariana, São Paulo',
        current_plan: 'Premium',
        has_spotlight: true
      },
      {
        id: '2',
        full_name: 'Maria Santos',
        photo_url: null,
        rating_average: 4.8,
        total_reviews: 98,
        total_lessons: 256,
        engagement_score: 88,
        ranking_position: 2,
        teaching_category: ['A', 'B'],
        price_per_hour: 90,
        base_location: 'Pinheiros, São Paulo',
        current_plan: 'Pro',
        has_spotlight: false
      }
    ]

    return NextResponse.json({
      instructors: mockInstructors,
      total: mockInstructors.length,
      limit,
      offset
    })
  } catch (error) {
    console.error('Error fetching ranking:', error)
    return NextResponse.json(
      { error: 'Failed to fetch ranking' },
      { status: 500 }
    )
  }
}

// POST /api/ranking/calculate - Recalcular ranking de todos os instrutores
export async function POST() {
  try {
    // TODO: Executar função do Supabase
    // SELECT calculate_instructor_rankings();

    // Esta função deve ser executada periodicamente (cron job)
    // ou após eventos que afetem o ranking (nova avaliação, aula concluída)

    return NextResponse.json({
      message: 'Rankings recalculated successfully'
    })
  } catch (error) {
    console.error('Error calculating rankings:', error)
    return NextResponse.json(
      { error: 'Failed to calculate rankings' },
      { status: 500 }
    )
  }
}
