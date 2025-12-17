// Componente de modal para seleção de método de pagamento

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { CreditCard, Smartphone, FileText, Check } from "lucide-react"

interface PaymentMethodModalProps {
  open: boolean
  onClose: () => void
  amount: number
  type: 'subscription' | 'spotlight'
  planName?: string
  duration?: string
  onConfirm: (method: 'credit_card' | 'pix' | 'boleto') => void
}

export function PaymentMethodModal({
  open,
  onClose,
  amount,
  type,
  planName,
  duration,
  onConfirm
}: PaymentMethodModalProps) {
  const [selectedMethod, setSelectedMethod] = useState<'credit_card' | 'pix' | 'boleto' | null>(null)

  const paymentMethods = [
    {
      id: 'credit_card' as const,
      name: 'Cartão de Crédito',
      description: 'Aprovação instantânea',
      icon: CreditCard,
      badge: 'Recomendado',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'pix' as const,
      name: 'PIX',
      description: 'Aprovação em até 2 minutos',
      icon: Smartphone,
      badge: 'Rápido',
      color: 'from-green-500 to-green-600'
    },
    {
      id: 'boleto' as const,
      name: 'Boleto',
      description: 'Aprovação em até 3 dias úteis',
      icon: FileText,
      badge: null,
      color: 'from-gray-500 to-gray-600'
    }
  ]

  const handleConfirm = () => {
    if (selectedMethod) {
      onConfirm(selectedMethod)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl">
            Escolha o método de pagamento
          </DialogTitle>
          <DialogDescription>
            {type === 'subscription' && planName && (
              <>Assinatura do plano <strong>{planName}</strong></>
            )}
            {type === 'spotlight' && duration && (
              <>Destaque pago por <strong>{duration}</strong></>
            )}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Valor */}
          <div className="text-center p-6 bg-gray-50 rounded-lg">
            <div className="text-sm text-gray-600 mb-1">Valor total</div>
            <div className="text-4xl font-bold text-blue-600">
              R$ {amount.toFixed(2).replace('.', ',')}
            </div>
            {type === 'subscription' && (
              <div className="text-sm text-gray-500 mt-1">por mês</div>
            )}
          </div>

          {/* Métodos de Pagamento */}
          <div className="space-y-3">
            {paymentMethods.map((method) => {
              const Icon = method.icon
              const isSelected = selectedMethod === method.id

              return (
                <Card
                  key={method.id}
                  className={`p-4 cursor-pointer transition-all ${
                    isSelected
                      ? 'border-2 border-blue-500 shadow-lg'
                      : 'border-2 border-transparent hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedMethod(method.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 bg-gradient-to-br ${method.color} rounded-lg flex items-center justify-center`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{method.name}</span>
                          {method.badge && (
                            <Badge className="bg-blue-100 text-blue-700">
                              {method.badge}
                            </Badge>
                          )}
                        </div>
                        <div className="text-sm text-gray-600">{method.description}</div>
                      </div>
                    </div>
                    {isSelected && (
                      <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </div>
                </Card>
              )
            })}
          </div>

          {/* Informações Adicionais */}
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="text-sm text-blue-800">
              <strong>Pagamento seguro:</strong> Todas as transações são processadas 
              de forma segura através de gateways certificados.
            </div>
          </div>

          {/* Botões */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1"
              onClick={onClose}
            >
              Cancelar
            </Button>
            <Button
              className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700"
              onClick={handleConfirm}
              disabled={!selectedMethod}
            >
              Continuar para pagamento
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
