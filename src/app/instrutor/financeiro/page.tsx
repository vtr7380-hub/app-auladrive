"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Wallet,
  TrendingUp,
  Download,
  DollarSign,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  FileText,
  CreditCard
} from "lucide-react"
import Link from "next/link"

export default function FinanceiroPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("30")
  const [pixKey, setPixKey] = useState("")
  const [pixKeyType, setPixKeyType] = useState("cpf")
  const [withdrawAmount, setWithdrawAmount] = useState("")

  // Dados mockados - viriam da API
  const walletData = {
    availableBalance: 2450.80,
    pendingBalance: 890.50,
    totalEarned: 15680.30,
    totalWithdrawn: 12339.00,
    lastWithdrawal: "2024-01-15"
  }

  const periodStats = {
    grossEarnings: 3240.00,
    platformFee: 324.00,
    netEarnings: 2916.00,
    totalLessons: 28,
    averagePerLesson: 104.14
  }

  const transactions = [
    {
      id: "1",
      type: "credit",
      description: "Aula com Maria Silva",
      date: "2024-01-20",
      time: "14:30",
      grossAmount: 120.00,
      fee: 12.00,
      netAmount: 108.00,
      status: "completed"
    },
    {
      id: "2",
      type: "credit",
      description: "Aula com João Santos",
      date: "2024-01-20",
      time: "10:00",
      grossAmount: 100.00,
      fee: 10.00,
      netAmount: 90.00,
      status: "completed"
    },
    {
      id: "3",
      type: "debit",
      description: "Saque via PIX",
      date: "2024-01-19",
      time: "16:45",
      grossAmount: 0,
      fee: 0,
      netAmount: -500.00,
      status: "completed"
    },
    {
      id: "4",
      type: "credit",
      description: "Aula com Ana Costa",
      date: "2024-01-19",
      time: "15:00",
      grossAmount: 120.00,
      fee: 12.00,
      netAmount: 108.00,
      status: "pending"
    },
    {
      id: "5",
      type: "credit",
      description: "Aula com Pedro Lima",
      date: "2024-01-18",
      time: "11:30",
      grossAmount: 100.00,
      fee: 10.00,
      netAmount: 90.00,
      status: "completed"
    }
  ]

  const withdrawals = [
    {
      id: "1",
      amount: 500.00,
      pixKey: "***.***.***-12",
      status: "completed",
      requestedAt: "2024-01-19T16:45:00",
      completedAt: "2024-01-19T17:30:00"
    },
    {
      id: "2",
      amount: 1000.00,
      pixKey: "***.***.***-12",
      status: "completed",
      requestedAt: "2024-01-10T10:20:00",
      completedAt: "2024-01-10T14:15:00"
    }
  ]

  const handleWithdraw = () => {
    // Implementar lógica de saque
    console.log("Saque solicitado:", { amount: withdrawAmount, pixKey, pixKeyType })
  }

  const handleExportCSV = () => {
    // Implementar exportação CSV
    console.log("Exportando CSV...")
  }

  const handleExportPDF = () => {
    // Implementar exportação PDF
    console.log("Exportando PDF...")
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" asChild>
                <Link href="/instrutor/dashboard">← Voltar</Link>
              </Button>
              <div>
                <h1 className="text-2xl font-bold">Financeiro</h1>
                <p className="text-sm text-gray-600">Gerencie seus ganhos e saques</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={handleExportCSV}>
                <Download className="w-4 h-4 mr-2" />
                CSV
              </Button>
              <Button variant="outline" onClick={handleExportPDF}>
                <Download className="w-4 h-4 mr-2" />
                PDF
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Saldo */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 bg-gradient-to-br from-green-500 to-green-600 text-white">
            <div className="flex items-center justify-between mb-4">
              <Wallet className="w-8 h-8 opacity-80" />
              <Badge className="bg-white/20 text-white border-0">
                Disponível
              </Badge>
            </div>
            <div className="text-3xl font-bold mb-1">
              R$ {walletData.availableBalance.toFixed(2).replace('.', ',')}
            </div>
            <p className="text-green-100 text-sm">Pronto para saque</p>
            
            <Dialog>
              <DialogTrigger asChild>
                <Button className="w-full mt-4 bg-white text-green-600 hover:bg-green-50">
                  Solicitar Saque
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Solicitar Saque via PIX</DialogTitle>
                  <DialogDescription>
                    O saque será processado em até 2 horas úteis
                  </DialogDescription>
                </DialogHeader>
                
                <div className="space-y-4 mt-4">
                  <div>
                    <Label>Valor do Saque</Label>
                    <Input
                      type="number"
                      placeholder="0,00"
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(e.target.value)}
                      className="text-lg font-semibold"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Disponível: R$ {walletData.availableBalance.toFixed(2).replace('.', ',')}
                    </p>
                  </div>

                  <div>
                    <Label>Tipo de Chave PIX</Label>
                    <Select value={pixKeyType} onValueChange={setPixKeyType}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cpf">CPF</SelectItem>
                        <SelectItem value="email">E-mail</SelectItem>
                        <SelectItem value="phone">Telefone</SelectItem>
                        <SelectItem value="random">Chave Aleatória</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Chave PIX</Label>
                    <Input
                      placeholder="Digite sua chave PIX"
                      value={pixKey}
                      onChange={(e) => setPixKey(e.target.value)}
                    />
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div className="text-sm text-blue-800">
                        <strong>Importante:</strong> Certifique-se de que a chave PIX está cadastrada no seu CPF.
                        Saques para chaves de terceiros serão recusados.
                      </div>
                    </div>
                  </div>

                  <Button 
                    className="w-full" 
                    onClick={handleWithdraw}
                    disabled={!withdrawAmount || !pixKey}
                  >
                    Confirmar Saque
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <Clock className="w-8 h-8 text-yellow-600" />
              <Badge className="bg-yellow-100 text-yellow-700">
                Pendente
              </Badge>
            </div>
            <div className="text-3xl font-bold mb-1">
              R$ {walletData.pendingBalance.toFixed(2).replace('.', ',')}
            </div>
            <p className="text-gray-600 text-sm">Liberação em 7 dias</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <TrendingUp className="w-8 h-8 text-blue-600" />
              <Badge className="bg-blue-100 text-blue-700">
                Total Ganho
              </Badge>
            </div>
            <div className="text-3xl font-bold mb-1">
              R$ {walletData.totalEarned.toFixed(2).replace('.', ',')}
            </div>
            <p className="text-gray-600 text-sm">Histórico completo</p>
          </Card>
        </div>

        {/* Estatísticas do Período */}
        <Card className="p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Calendar className="w-6 h-6 text-blue-600" />
              <h2 className="text-xl font-bold">Ganhos do Período</h2>
            </div>
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7">Últimos 7 dias</SelectItem>
                <SelectItem value="30">Últimos 30 dias</SelectItem>
                <SelectItem value="90">Últimos 90 dias</SelectItem>
                <SelectItem value="365">Último ano</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid md:grid-cols-5 gap-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">Valor Bruto</div>
              <div className="text-2xl font-bold text-gray-900">
                R$ {periodStats.grossEarnings.toFixed(2).replace('.', ',')}
              </div>
            </div>

            <div className="p-4 bg-red-50 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">Taxa do App (10%)</div>
              <div className="text-2xl font-bold text-red-600">
                - R$ {periodStats.platformFee.toFixed(2).replace('.', ',')}
              </div>
            </div>

            <div className="p-4 bg-green-50 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">Valor Líquido</div>
              <div className="text-2xl font-bold text-green-600">
                R$ {periodStats.netEarnings.toFixed(2).replace('.', ',')}
              </div>
            </div>

            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">Total de Aulas</div>
              <div className="text-2xl font-bold text-blue-600">
                {periodStats.totalLessons}
              </div>
            </div>

            <div className="p-4 bg-purple-50 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">Média por Aula</div>
              <div className="text-2xl font-bold text-purple-600">
                R$ {periodStats.averagePerLesson.toFixed(2).replace('.', ',')}
              </div>
            </div>
          </div>
        </Card>

        {/* Histórico de Transações */}
        <Card className="p-6 mb-8">
          <div className="flex items-center gap-2 mb-6">
            <FileText className="w-6 h-6 text-blue-600" />
            <h2 className="text-xl font-bold">Histórico de Transações</h2>
          </div>

          <div className="space-y-3">
            {transactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    transaction.type === 'credit' 
                      ? 'bg-green-100' 
                      : 'bg-red-100'
                  }`}>
                    {transaction.type === 'credit' ? (
                      <ArrowDownRight className="w-5 h-5 text-green-600" />
                    ) : (
                      <ArrowUpRight className="w-5 h-5 text-red-600" />
                    )}
                  </div>
                  
                  <div>
                    <div className="font-semibold">{transaction.description}</div>
                    <div className="text-sm text-gray-600">
                      {new Date(transaction.date).toLocaleDateString('pt-BR')} às {transaction.time}
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className={`text-lg font-bold ${
                    transaction.type === 'credit' 
                      ? 'text-green-600' 
                      : 'text-red-600'
                  }`}>
                    {transaction.type === 'credit' ? '+' : ''} R$ {Math.abs(transaction.netAmount).toFixed(2).replace('.', ',')}
                  </div>
                  
                  {transaction.type === 'credit' && (
                    <div className="text-xs text-gray-500">
                      Bruto: R$ {transaction.grossAmount.toFixed(2).replace('.', ',')} | 
                      Taxa: R$ {transaction.fee.toFixed(2).replace('.', ',')}
                    </div>
                  )}
                  
                  <div className="flex items-center justify-end gap-1 mt-1">
                    {transaction.status === 'completed' ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                        <span className="text-xs text-green-600">Concluído</span>
                      </>
                    ) : (
                      <>
                        <Clock className="w-4 h-4 text-yellow-600" />
                        <span className="text-xs text-yellow-600">Pendente</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Histórico de Saques */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-6">
            <CreditCard className="w-6 h-6 text-blue-600" />
            <h2 className="text-xl font-bold">Histórico de Saques</h2>
          </div>

          <div className="space-y-3">
            {withdrawals.map((withdrawal) => (
              <div
                key={withdrawal.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <DollarSign className="w-5 h-5 text-blue-600" />
                  </div>
                  
                  <div>
                    <div className="font-semibold">Saque via PIX</div>
                    <div className="text-sm text-gray-600">
                      Chave: {withdrawal.pixKey}
                    </div>
                    <div className="text-xs text-gray-500">
                      Solicitado em {new Date(withdrawal.requestedAt).toLocaleString('pt-BR')}
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-lg font-bold text-blue-600">
                    R$ {withdrawal.amount.toFixed(2).replace('.', ',')}
                  </div>
                  
                  <div className="flex items-center justify-end gap-1 mt-1">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span className="text-xs text-green-600">
                      Concluído em {new Date(withdrawal.completedAt!).toLocaleString('pt-BR')}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
