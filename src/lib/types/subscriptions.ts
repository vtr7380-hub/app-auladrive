// Types para o sistema de planos e assinaturas

export interface SubscriptionPlan {
  id: string
  name: string
  slug: 'basico' | 'pro' | 'premium'
  price_monthly: number
  max_weekly_hours: number
  max_simultaneous_students: number
  visibility_boost: number // 1x, 2x, 3x
  search_priority: number // 0-100
  features: string[]
  is_active: boolean
  created_at: string
}

export interface InstructorSubscription {
  id: string
  instructor_id: string
  plan_id: string
  plan?: SubscriptionPlan
  status: 'active' | 'cancelled' | 'expired' | 'pending_payment'
  started_at: string
  expires_at: string
  cancelled_at?: string
  auto_renew: boolean
  payment_method?: 'credit_card' | 'pix' | 'boleto'
  last_payment_id?: string
  created_at: string
  updated_at: string
}

export interface SpotlightPurchase {
  id: string
  instructor_id: string
  duration_hours: number // 24, 72, 168
  price: number
  status: 'active' | 'expired' | 'cancelled'
  started_at: string
  expires_at: string
  payment_id?: string
  created_at: string
}

export interface InstructorRanking {
  id: string
  instructor_id: string
  full_name: string
  photo_url?: string
  rating_average: number
  total_reviews: number
  total_lessons: number
  engagement_score: number
  ranking_position: number
  current_plan?: string
  has_spotlight: boolean
  teaching_category: string[]
  price_per_hour: number
  base_location: string
}

export interface PaymentIntent {
  id: string
  payment_type: 'lesson' | 'subscription' | 'spotlight'
  amount: number
  payment_method: 'credit_card' | 'debit_card' | 'pix' | 'boleto'
  payment_gateway: 'stripe' | 'mercadopago'
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'refunded'
  created_at: string
}

export interface SpotlightOption {
  duration: number // em horas
  price: number
  label: string
  popular?: boolean
  discount?: number // percentual de desconto
}

export const SPOTLIGHT_OPTIONS: SpotlightOption[] = [
  {
    duration: 24,
    price: 19.90,
    label: '24 horas',
    popular: false
  },
  {
    duration: 72,
    price: 49.90,
    label: '3 dias',
    popular: true,
    discount: 15 // 15% de desconto vs comprar 3x 24h
  },
  {
    duration: 168,
    price: 89.90,
    label: '7 dias',
    popular: false,
    discount: 35 // 35% de desconto vs comprar 7x 24h
  }
]

export interface InstructorDashboardData {
  instructor: {
    id: string
    name: string
    photo_url?: string
    email: string
  }
  currentPlan: {
    name: string
    slug: string
    color: string
    expires_at?: string
  }
  subscription?: InstructorSubscription
  spotlight?: SpotlightPurchase
  stats: {
    rating: number
    totalReviews: number
    totalLessons: number
    engagementScore: number
    rankingPosition: number
  }
  thisMonth: {
    lessons: number
    earnings: number
    newStudents: number
  }
  recommendations: Array<{
    title: string
    description: string
    impact: string
    icon: string
    action?: string
  }>
}

// Helpers para cálculos

export function calculateRemainingHours(expiresAt: string): number {
  const now = new Date()
  const expires = new Date(expiresAt)
  const diff = expires.getTime() - now.getTime()
  return Math.max(0, Math.floor(diff / (1000 * 60 * 60)))
}

export function calculateRemainingDays(expiresAt: string): number {
  const hours = calculateRemainingHours(expiresAt)
  return Math.floor(hours / 24)
}

export function isSpotlightActive(spotlight?: SpotlightPurchase): boolean {
  if (!spotlight || spotlight.status !== 'active') return false
  return new Date(spotlight.expires_at) > new Date()
}

export function isSubscriptionActive(subscription?: InstructorSubscription): boolean {
  if (!subscription || subscription.status !== 'active') return false
  return new Date(subscription.expires_at) > new Date()
}

export function getPlanColor(slug: string): string {
  const colors = {
    basico: 'gray',
    pro: 'blue',
    premium: 'yellow'
  }
  return colors[slug as keyof typeof colors] || 'gray'
}

export function getPlanIcon(slug: string): string {
  const icons = {
    basico: 'Star',
    pro: 'Zap',
    premium: 'Crown'
  }
  return icons[slug as keyof typeof icons] || 'Star'
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value)
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  }).format(new Date(date))
}

export function formatDateTime(date: string): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(date))
}
