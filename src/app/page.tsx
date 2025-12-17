"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Car, Users, Star, Shield, CheckCircle, Phone, Mail, MapPin } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Car className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold text-blue-600">AulaDrive</span>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" asChild>
              <Link href="/login">Entrar</Link>
            </Button>
            <Button asChild>
              <Link href="/cadastro">Começar agora</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Aprenda a dirigir com
            <span className="text-blue-600"> segurança</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Conecte-se com instrutores qualificados e alcance sua independência no volante.
            Aulas práticas e teóricas adaptadas ao seu ritmo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8 py-4" asChild>
              <Link href="/buscar-instrutor">
                Encontrar instrutor
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-4" asChild>
              <Link href="/cadastro/instrutor">Tornar-se instrutor</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Como Funciona */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            Como funciona
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">1. Escolha seu instrutor</h3>
              <p className="text-gray-600">
                Navegue por perfis verificados e escolha o instrutor ideal para você.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Car className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">2. Agende suas aulas</h3>
              <p className="text-gray-600">
                Marque horários convenientes e acompanhe seu progresso.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">3. Dirija com segurança</h3>
              <p className="text-gray-600">
                Aprenda as melhores práticas e obtenha sua habilitação.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefícios */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            Por que escolher o AulaDrive?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="p-6">
              <CheckCircle className="w-12 h-12 text-green-500 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Instrutores verificados</h3>
              <p className="text-gray-600">
                Todos os instrutores passam por rigorosa verificação de antecedentes.
              </p>
            </Card>
            <Card className="p-6">
              <Star className="w-12 h-12 text-yellow-500 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Avaliações e comentários</h3>
              <p className="text-gray-600">
                Veja o que outros alunos dizem sobre seus instrutores.
              </p>
            </Card>
            <Card className="p-6">
              <Shield className="w-12 h-12 text-blue-500 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Seguro e confiável</h3>
              <p className="text-gray-600">
                Plataforma segura com proteção de dados e pagamentos.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Para Instrutores */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Torne-se um instrutor
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Compartilhe seu conhecimento e ajude novos motoristas a conquistarem a estrada.
          </p>
          <Button size="lg" variant="secondary" className="text-lg px-8 py-4" asChild>
            <Link href="/cadastro/instrutor">
              Começar como instrutor
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-br from-blue-600 to-blue-700 text-white p-12 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Pronto para começar?
            </h2>
            <p className="text-xl text-white mb-8 max-w-2xl mx-auto">
              Junte-se a centenas de alunos e instrutores que já confiam no AulaDrive
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-white text-blue-600 hover:bg-blue-50 text-lg"
                asChild
              >
                <Link href="/cadastro/aluno">
                  Sou aluno
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-2 border-white text-white hover:bg-white/10 text-lg bg-transparent"
                asChild
              >
                <Link href="/cadastro/instrutor">
                  Sou instrutor
                </Link>
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Car className="w-6 h-6 text-blue-400" />
                <span className="text-xl font-bold">AulaDrive</span>
              </div>
              <p className="text-gray-400">
                Conectando alunos e instrutores de direção.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Plataforma</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/buscar-instrutor" className="hover:text-white">Encontrar instrutor</Link></li>
                <li><Link href="/cadastro/instrutor" className="hover:text-white">Tornar-se instrutor</Link></li>
                <li><Link href="/como-funciona" className="hover:text-white">Como funciona</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Suporte</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/ajuda" className="hover:text-white">Central de ajuda</Link></li>
                <li><Link href="/contato" className="hover:text-white">Contato</Link></li>
                <li><Link href="/faq" className="hover:text-white">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Contato</h3>
              <div className="space-y-2 text-gray-400">
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span>contato.auladrive@gmail.com</span>
                </div>


                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4" />
                  <span>São Paulo, SP</span>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 AulaDrive. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}