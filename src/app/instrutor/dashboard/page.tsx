"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Crown,
  Zap,
  TrendingUp,
  Clock,
  Calendar,
  DollarSign,
  Star,
  Users,
  Award,
  ArrowRight,
  Sparkles,
  Target,
  CheckCircle2
} from "lucide-react"
import Link from "next/link"

export default function InstrutorDashboard() {
  // Dados mockados - viriam do banco de dados
  const instructorData = {
    name: "João Silva",
    currentPlan: {
      name: "Básico",
      slug: "basico",
      color: "gray"
    },
    subscription: {
      status: "active",
      expiresAt: "2024-12-31",
      autoRenew: true
    },
    spotlight: {
      active: false,
      expiresAt: null,
      remainingHours: 0
    },
    stats: {
      rating: 4.8,
      totalReviews: 127,
      totalLessons: 342,
      engagementScore: 78,
      rankingPosition: 15
    },
    thisMonth: {
      lessons: 28,
      earnings: 2240.00,
      newStudents: 5
    },
    recommendations: [
      {
        title: "Melhore sua avaliação",
        description: "Responda rapidamente às solicitações para aumentar sua nota",
        impact: "+5 posições no ranking",
        icon: Star
      },
      {
        title: "Aumente sua disponibilidade",
        description: "Adicione mais horários para receber mais solicitações",
        impact: "+30% de visibilidade",
        icon: Clock
      },
      {
        title: "Faça upgrade para Pro",
        description: "Apareça 2x mais nas buscas e receba mais alunos",
        impact: "+100% de visibilidade",
        icon: TrendingUp
      }
    ]
  }

  const spotlightOptions = [
    {
      duration: 24,
      price: 19.90,
      label: "24 horas",
      popular: false
    },
    {
      duration: 72,
      price: 49.90,
      label: "3 dias",
      popular: true
    },
    {
      duration: 168,
      price: 89.90,
      label: "7 dias",
      popular: false
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full" />
              <div>
                <div className="font-semibold">{instructorData.name}</div>
                <div className="text-sm text-gray-500">Instrutor</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" asChild>
                <Link href="/instrutor/financeiro">Financeiro</Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link href="/instrutor/agenda">Agenda</Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link href="/instrutor/chat">Chat</Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link href="/">Sair</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Plano Atual */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">Seu Plano</h2>
            <Button asChild>
              <Link href="/instrutor/planos">
                Ver todos os planos
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>

          <Card className="p-6 bg-gradient-to-br from-gray-50 to-white border-2">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-gray-500 to-gray-600 rounded-2xl flex items-center justify-center">
                  <Star className="w-8 h-8 text-white" />
                </div>
                <div>
                  <Badge className="bg-gray-100 text-gray-700 mb-2">
                    Plano Atual
                  </Badge>
                  <h3 className="text-2xl font-bold mb-1">Plano Básico</h3>
                  <p className="text-gray-600 mb-4">Grátis para sempre</p>
                  
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div>
                      <div className="text-sm text-gray-500">Horários/semana</div>
                      <div className="font-semibold">20h</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Alunos simultâneos</div>
                      <div className="font-semibold">5</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Visibilidade</div>
                      <div className="font-semibold">1x</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    Renovação automática ativa
                  </div>
                </div>
              </div>

              <div className="text-right">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-blue-700">
                  Fazer Upgrade
                </Button>
                <p className="text-xs text-gray-500 mt-2">
                  Aumente sua visibilidade em até 3x
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Destaque Pago */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-6 h-6 text-yellow-500" />
            <h2 className="text-2xl font-bold">Destaque Pago</h2>
          </div>

          {!instructorData.spotlight.active ? (
            <Card className="p-6 bg-gradient-to-br from-yellow-50 to-white border-2 border-yellow-200">
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-2">
                  Apareça no topo das buscas! 🚀
                </h3>
                <p className="text-gray-600">
                  Compre destaque temporário e seja visto primeiro pelos alunos. 
                  Seu perfil aparecerá com uma marca especial e no topo de todas as listas.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-4 mb-6">
                {spotlightOptions.map((option) => (
                  <Card 
                    key={option.duration}
                    className={`p-4 cursor-pointer hover:shadow-lg transition-shadow ${
                      option.popular ? 'border-2 border-yellow-500' : ''
                    }`}
                  >
                    {option.popular && (
                      <Badge className="bg-yellow-500 text-white mb-2">
                        Mais Popular
                      </Badge>
                    )}
                    <div className="text-center">
                      <div className="text-3xl font-bold mb-1">
                        R$ {option.price.toFixed(2).replace('.', ',')}
                      </div>
                      <div className="text-sm text-gray-600 mb-4">{option.label}</div>
                      <Button 
                        className="w-full"
                        variant={option.popular ? 'default' : 'outline'}
                      >
                        Comprar Destaque
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>

              <div className="bg-yellow-100 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Target className="w-5 h-5 text-yellow-700 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-yellow-800">
                    <strong>Dica:</strong> Instrutores com destaque ativo recebem em média 
                    <strong> 5x mais solicitações de aula</strong> durante o período ativo.
                  </div>
                </div>
              </div>
            </Card>
          ) : (
            <Card className="p-6 bg-gradient-to-br from-yellow-50 to-white border-2 border-yellow-500">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-2xl flex items-center justify-center">
                    <Sparkles className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <Badge className="bg-yellow-500 text-white mb-2">
                      Destaque Ativo
                    </Badge>
                    <h3 className="text-xl font-bold mb-1">Você está em destaque!</h3>
                    <p className="text-gray-600">
                      Seu perfil está aparecendo no topo das buscas
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-yellow-600 mb-1">
                    {instructorData.spotlight.remainingHours}h
                  </div>
                  <div className="text-sm text-gray-600">restantes</div>
                </div>
              </div>
            </Card>
          )}
        </div>

        {/* Ranking e Estatísticas */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Ranking */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-bold">Seu Ranking</h2>
            </div>

            <Card className="p-6">
              <div className="text-center mb-6">
                <div className="text-6xl font-bold text-blue-600 mb-2">
                  #{instructorData.stats.rankingPosition}
                </div>
                <p className="text-gray-600">Posição no ranking geral</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-yellow-500" />
                    <span className="text-sm font-medium">Avaliação média</span>
                  </div>
                  <span className="font-bold">{instructorData.stats.rating}/5.0</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-blue-500" />
                    <span className="text-sm font-medium">Total de avaliações</span>
                  </div>
                  <span className="font-bold">{instructorData.stats.totalReviews}</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-green-500" />
                    <span className="text-sm font-medium">Aulas realizadas</span>
                  </div>
                  <span className="font-bold">{instructorData.stats.totalLessons}</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-purple-500" />
                    <span className="text-sm font-medium">Score de engajamento</span>
                  </div>
                  <span className="font-bold">{instructorData.stats.engagementScore}/100</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Como funciona:</strong> Seu ranking é calculado com base em avaliações, 
                  número de aulas e engajamento. Quanto melhor sua posição, mais você aparece nas buscas!
                </p>
              </div>
            </Card>
          </div>

          {/* Estatísticas do Mês */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-6 h-6 text-green-600" />
              <h2 className="text-2xl font-bold">Este Mês</h2>
            </div>

            <div className="space-y-4">
              <Card className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-green-600" />
                    <span className="text-gray-600">Ganhos</span>
                  </div>
                  <Badge className="bg-green-100 text-green-700">
                    +12% vs mês anterior
                  </Badge>
                </div>
                <div className="text-3xl font-bold text-green-600">
                  R$ {instructorData.thisMonth.earnings.toFixed(2).replace('.', ',')}
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-600">Aulas realizadas</span>
                </div>
                <div className="text-3xl font-bold text-blue-600">
                  {instructorData.thisMonth.lessons}
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-5 h-5 text-purple-600" />
                  <span className="text-gray-600">Novos alunos</span>
                </div>
                <div className="text-3xl font-bold text-purple-600">
                  {instructorData.thisMonth.newStudents}
                </div>
              </Card>
            </div>
          </div>
        </div>

        {/* Recomendações */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-bold">Como Melhorar Seu Ranking</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {instructorData.recommendations.map((rec, index) => {
              const Icon = rec.icon
              return (
                <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-bold mb-2">{rec.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{rec.description}</p>
                  <Badge className="bg-green-100 text-green-700">
                    {rec.impact}
                  </Badge>
                </Card>
              )
            })}
          </div>
        </div>

        {/* CTA para Upgrade */}
        <Card className="p-8 bg-gradient-to-br from-blue-600 to-blue-700 text-white text-center">
          <Crown className="w-16 h-16 mx-auto mb-4 opacity-90" />
          <h2 className="text-3xl font-bold mb-2">
            Pronto para crescer ainda mais?
          </h2>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Faça upgrade para o plano Pro ou Premium e apareça até 3x mais nas buscas, 
            atenda mais alunos e maximize seus ganhos!
          </p>
          <Button 
            size="lg" 
            className="bg-white text-blue-600 hover:bg-blue-50"
            asChild
          >
            <Link href="/instrutor/planos">
              Ver Planos e Preços
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </Card>
      </div>
    </div>
  )
}
