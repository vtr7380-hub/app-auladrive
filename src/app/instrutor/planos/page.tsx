"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Check, 
  Crown, 
  Zap, 
  Star,
  TrendingUp,
  Users,
  Clock,
  ArrowLeft
} from "lucide-react"
import Link from "next/link"

const plans = [
  {
    id: 'basico',
    name: 'Básico',
    price: 0,
    icon: Star,
    color: 'from-gray-500 to-gray-600',
    badge: 'Grátis',
    badgeColor: 'bg-gray-100 text-gray-700',
    features: [
      'Perfil básico',
      'Até 20h/semana',
      'Até 5 alunos simultâneos',
      'Visibilidade padrão',
      'Suporte por e-mail'
    ],
    limits: {
      weeklyHours: 20,
      students: 5,
      visibility: '1x'
    }
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 49.90,
    icon: Zap,
    color: 'from-blue-500 to-blue-600',
    badge: 'Mais Popular',
    badgeColor: 'bg-blue-100 text-blue-700',
    popular: true,
    features: [
      'Perfil destacado com badge Pro',
      'Até 40h/semana',
      'Até 15 alunos simultâneos',
      'Aparece 2x mais nas buscas',
      'Prioridade nas recomendações',
      'Suporte prioritário'
    ],
    limits: {
      weeklyHours: 40,
      students: 15,
      visibility: '2x'
    }
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 99.90,
    icon: Crown,
    color: 'from-yellow-500 to-yellow-600',
    badge: 'Melhor Valor',
    badgeColor: 'bg-yellow-100 text-yellow-700',
    features: [
      'Perfil premium com badge exclusivo',
      'Horários ilimitados',
      'Alunos ilimitados',
      'Aparece 3x mais nas buscas',
      'Topo das recomendações',
      'Destaque visual nas listas',
      'Suporte VIP 24/7',
      'Relatórios avançados'
    ],
    limits: {
      weeklyHours: '∞',
      students: '∞',
      visibility: '3x'
    }
  }
]

export default function PlanosPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <Button variant="ghost" asChild>
            <Link href="/instrutor/dashboard">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar ao Dashboard
            </Link>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Badge className="bg-blue-100 text-blue-700 mb-4">
            <TrendingUp className="w-3 h-3 mr-1" />
            Planos de Assinatura
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Escolha o plano ideal para{" "}
            <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
              impulsionar sua carreira
            </span>
          </h1>
          <p className="text-xl text-gray-600">
            Aumente sua visibilidade, conquiste mais alunos e maximize seus ganhos
          </p>
        </div>

        {/* Comparação Rápida */}
        <div className="grid md:grid-cols-3 gap-6 mb-8 max-w-4xl mx-auto">
          <Card className="p-6 text-center">
            <Clock className="w-8 h-8 text-blue-600 mx-auto mb-3" />
            <div className="text-2xl font-bold mb-1">Mais horários</div>
            <p className="text-sm text-gray-600">Ofereça mais disponibilidade</p>
          </Card>
          <Card className="p-6 text-center">
            <Users className="w-8 h-8 text-blue-600 mx-auto mb-3" />
            <div className="text-2xl font-bold mb-1">Mais alunos</div>
            <p className="text-sm text-gray-600">Atenda mais estudantes</p>
          </Card>
          <Card className="p-6 text-center">
            <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-3" />
            <div className="text-2xl font-bold mb-1">Mais visibilidade</div>
            <p className="text-sm text-gray-600">Apareça mais nas buscas</p>
          </Card>
        </div>

        {/* Planos */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => {
            const Icon = plan.icon
            return (
              <Card 
                key={plan.id}
                className={`relative overflow-hidden ${
                  plan.popular 
                    ? 'border-2 border-blue-500 shadow-xl scale-105' 
                    : 'border-2'
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-blue-500 text-white px-4 py-1 text-sm font-semibold rounded-bl-lg">
                    Recomendado
                  </div>
                )}

                <div className="p-8">
                  {/* Header do Plano */}
                  <div className="mb-6">
                    <div className={`w-16 h-16 bg-gradient-to-br ${plan.color} rounded-2xl flex items-center justify-center mb-4`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <Badge className={plan.badgeColor}>
                      {plan.badge}
                    </Badge>
                    <h3 className="text-2xl font-bold mt-3 mb-2">{plan.name}</h3>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold">
                        R$ {plan.price.toFixed(2).replace('.', ',')}
                      </span>
                      <span className="text-gray-500">/mês</span>
                    </div>
                  </div>

                  {/* Limites */}
                  <div className="mb-6 p-4 bg-gray-50 rounded-lg space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Horários/semana:</span>
                      <span className="font-semibold">{plan.limits.weeklyHours}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Alunos simultâneos:</span>
                      <span className="font-semibold">{plan.limits.students}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Visibilidade:</span>
                      <span className="font-semibold">{plan.limits.visibility}</span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="space-y-3 mb-8">
                    {plan.features.map((feature, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <Button 
                    className={`w-full ${
                      plan.popular
                        ? 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800'
                        : ''
                    }`}
                    variant={plan.popular ? 'default' : 'outline'}
                    size="lg"
                  >
                    {plan.price === 0 ? 'Plano Atual' : 'Assinar Agora'}
                  </Button>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Benefícios Adicionais */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">
            Por que assinar um plano?
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">Mais visibilidade = Mais alunos</h3>
                  <p className="text-gray-600 text-sm">
                    Instrutores com planos pagos aparecem até 3x mais nas buscas e recebem 
                    prioridade nas recomendações do app.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">Atenda mais alunos</h3>
                  <p className="text-gray-600 text-sm">
                    Sem limites de horários ou alunos simultâneos, você pode maximizar 
                    seus ganhos sem restrições.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Crown className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">Destaque visual</h3>
                  <p className="text-gray-600 text-sm">
                    Badges exclusivos e destaque visual fazem você se destacar da concorrência 
                    e transmitir mais profissionalismo.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Zap className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">Suporte prioritário</h3>
                  <p className="text-gray-600 text-sm">
                    Tenha acesso a suporte prioritário e resolva qualquer problema 
                    rapidamente para não perder oportunidades.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* FAQ Rápido */}
        <div className="mt-16 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">
            Perguntas Frequentes
          </h2>
          <div className="space-y-4">
            <Card className="p-6">
              <h3 className="font-bold mb-2">Posso cancelar a qualquer momento?</h3>
              <p className="text-gray-600 text-sm">
                Sim! Você pode cancelar sua assinatura a qualquer momento. O plano permanece 
                ativo até o final do período pago.
              </p>
            </Card>
            <Card className="p-6">
              <h3 className="font-bold mb-2">Como funciona a renovação automática?</h3>
              <p className="text-gray-600 text-sm">
                Sua assinatura renova automaticamente todo mês. Você pode desativar a renovação 
                automática nas configurações.
              </p>
            </Card>
            <Card className="p-6">
              <h3 className="font-bold mb-2">Posso mudar de plano depois?</h3>
              <p className="text-gray-600 text-sm">
                Sim! Você pode fazer upgrade ou downgrade do seu plano a qualquer momento. 
                O valor é ajustado proporcionalmente.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
