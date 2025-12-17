"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Calendar as CalendarIcon,
  Clock,
  Plus,
  X,
  Check,
  AlertCircle,
  Users,
  MapPin,
  Bell
} from "lucide-react"
import Link from "next/link"
import { Calendar } from "@/components/ui/calendar"

export default function AgendaPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [selectedWeek, setSelectedWeek] = useState(0)

  // Dados mockados
  const weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
  const timeSlots = [
    '06:00', '07:00', '08:00', '09:00', '10:00', '11:00',
    '12:00', '13:00', '14:00', '15:00', '16:00', '17:00',
    '18:00', '19:00', '20:00', '21:00'
  ]

  const scheduledLessons = [
    {
      id: "1",
      date: "2024-01-22",
      startTime: "09:00",
      endTime: "10:00",
      status: "booked",
      student: {
        name: "Maria Silva",
        photo: null
      },
      location: "Shopping Iguatemi"
    },
    {
      id: "2",
      date: "2024-01-22",
      startTime: "14:00",
      endTime: "15:00",
      status: "booked",
      student: {
        name: "João Santos",
        photo: null
      },
      location: "Av. Paulista"
    },
    {
      id: "3",
      date: "2024-01-23",
      startTime: "10:00",
      endTime: "11:00",
      status: "available",
      student: null,
      location: null
    },
    {
      id: "4",
      date: "2024-01-23",
      startTime: "15:00",
      endTime: "16:00",
      status: "blocked",
      student: null,
      location: null
    }
  ]

  const upcomingLessons = [
    {
      id: "1",
      date: "2024-01-22",
      time: "09:00",
      student: "Maria Silva",
      location: "Shopping Iguatemi",
      status: "confirmed",
      reminderSent: true
    },
    {
      id: "2",
      date: "2024-01-22",
      time: "14:00",
      student: "João Santos",
      location: "Av. Paulista",
      status: "confirmed",
      reminderSent: true
    },
    {
      id: "3",
      date: "2024-01-23",
      time: "10:00",
      student: "Ana Costa",
      location: "Parque Ibirapuera",
      status: "pending",
      reminderSent: false
    }
  ]

  const cancellationPolicies = [
    {
      id: "1",
      name: "Flexível",
      description: "Cancelamento gratuito até 24h antes",
      hoursBeforeLesson: 24,
      feePercentage: 0,
      isDefault: true
    },
    {
      id: "2",
      name: "Moderada",
      description: "50% de multa entre 12-24h antes",
      hoursBeforeLesson: 12,
      feePercentage: 50,
      isDefault: false
    },
    {
      id: "3",
      name: "Rígida",
      description: "100% de multa em menos de 12h",
      hoursBeforeLesson: 0,
      feePercentage: 100,
      isDefault: false
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'booked':
        return 'bg-blue-100 text-blue-700 border-blue-300'
      case 'available':
        return 'bg-green-100 text-green-700 border-green-300'
      case 'blocked':
        return 'bg-gray-100 text-gray-700 border-gray-300'
      case 'completed':
        return 'bg-purple-100 text-purple-700 border-purple-300'
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300'
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'booked':
        return 'Reservado'
      case 'available':
        return 'Disponível'
      case 'blocked':
        return 'Bloqueado'
      case 'completed':
        return 'Concluído'
      default:
        return status
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" asChild>
                <Link href="/instrutor/dashboard">← Voltar</Link>
              </Button>
              <div>
                <h1 className="text-2xl font-bold">Agenda Inteligente</h1>
                <p className="text-sm text-gray-600">Gerencie seus horários e aulas</p>
              </div>
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              Adicionar Horário
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Calendário e Próximas Aulas */}
          <div className="lg:col-span-1 space-y-6">
            {/* Calendário */}
            <Card className="p-6">
              <h2 className="text-lg font-bold mb-4">Calendário</h2>
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                className="rounded-md border"
              />
            </Card>

            {/* Próximas Aulas */}
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-bold">Próximas Aulas</h2>
              </div>

              <div className="space-y-3">
                {upcomingLessons.map((lesson) => (
                  <div
                    key={lesson.id}
                    className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="font-semibold">{lesson.student}</div>
                        <div className="text-sm text-gray-600">
                          {new Date(lesson.date).toLocaleDateString('pt-BR')} às {lesson.time}
                        </div>
                      </div>
                      {lesson.reminderSent && (
                        <Badge className="bg-green-100 text-green-700 text-xs">
                          <Bell className="w-3 h-3 mr-1" />
                          Lembrete enviado
                        </Badge>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <MapPin className="w-4 h-4" />
                      {lesson.location}
                    </div>

                    {lesson.status === 'pending' && (
                      <div className="flex gap-2 mt-3">
                        <Button size="sm" className="flex-1">
                          <Check className="w-4 h-4 mr-1" />
                          Confirmar
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1">
                          <X className="w-4 h-4 mr-1" />
                          Recusar
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Card>

            {/* Políticas de Cancelamento */}
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <AlertCircle className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-bold">Política de Cancelamento</h2>
              </div>

              <div className="space-y-3">
                {cancellationPolicies.map((policy) => (
                  <div
                    key={policy.id}
                    className={`p-3 rounded-lg border-2 ${
                      policy.isDefault 
                        ? 'bg-blue-50 border-blue-300' 
                        : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="font-semibold">{policy.name}</div>
                      {policy.isDefault && (
                        <Badge className="bg-blue-600 text-white text-xs">
                          Ativa
                        </Badge>
                      )}
                    </div>
                    <div className="text-sm text-gray-600 mb-2">
                      {policy.description}
                    </div>
                    <div className="text-xs text-gray-500">
                      Multa: {policy.feePercentage}% do valor da aula
                    </div>
                  </div>
                ))}
              </div>

              <Button variant="outline" className="w-full mt-4">
                Alterar Política
              </Button>
            </Card>
          </div>

          {/* Grade de Horários Semanal */}
          <div className="lg:col-span-2">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <CalendarIcon className="w-6 h-6 text-blue-600" />
                  <h2 className="text-xl font-bold">Grade Semanal</h2>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    ← Semana Anterior
                  </Button>
                  <Button variant="outline" size="sm">
                    Próxima Semana →
                  </Button>
                </div>
              </div>

              {/* Grade de Horários */}
              <div className="overflow-x-auto">
                <div className="min-w-[800px]">
                  {/* Cabeçalho dos dias */}
                  <div className="grid grid-cols-8 gap-2 mb-2">
                    <div className="text-sm font-semibold text-gray-600">Horário</div>
                    {weekDays.map((day, index) => (
                      <div key={index} className="text-center">
                        <div className="text-sm font-semibold">{day}</div>
                        <div className="text-xs text-gray-500">
                          {new Date(2024, 0, 21 + index).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Grade de horários */}
                  <div className="space-y-1">
                    {timeSlots.map((time) => (
                      <div key={time} className="grid grid-cols-8 gap-2">
                        <div className="text-sm text-gray-600 py-2">{time}</div>
                        {weekDays.map((day, dayIndex) => {
                          // Simular alguns horários ocupados
                          const isBooked = Math.random() > 0.7
                          const isAvailable = Math.random() > 0.5
                          const isBlocked = Math.random() > 0.8
                          
                          let status = 'empty'
                          if (isBooked) status = 'booked'
                          else if (isBlocked) status = 'blocked'
                          else if (isAvailable) status = 'available'

                          return (
                            <button
                              key={`${time}-${dayIndex}`}
                              className={`
                                p-2 rounded text-xs font-medium transition-all
                                ${status === 'booked' ? 'bg-blue-100 text-blue-700 hover:bg-blue-200' : ''}
                                ${status === 'available' ? 'bg-green-100 text-green-700 hover:bg-green-200' : ''}
                                ${status === 'blocked' ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' : ''}
                                ${status === 'empty' ? 'bg-white border border-gray-200 hover:bg-gray-50' : ''}
                              `}
                            >
                              {status === 'booked' && (
                                <div className="flex items-center justify-center gap-1">
                                  <Users className="w-3 h-3" />
                                  <span>Reservado</span>
                                </div>
                              )}
                              {status === 'available' && 'Disponível'}
                              {status === 'blocked' && 'Bloqueado'}
                              {status === 'empty' && '+'}
                            </button>
                          )
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Legenda */}
              <div className="flex items-center gap-4 mt-6 pt-6 border-t">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-blue-100 border border-blue-300 rounded" />
                  <span className="text-sm text-gray-600">Reservado</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-100 border border-green-300 rounded" />
                  <span className="text-sm text-gray-600">Disponível</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-gray-100 border border-gray-300 rounded" />
                  <span className="text-sm text-gray-600">Bloqueado</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-white border border-gray-200 rounded" />
                  <span className="text-sm text-gray-600">Vazio</span>
                </div>
              </div>
            </Card>

            {/* Ações Rápidas */}
            <div className="grid md:grid-cols-3 gap-4 mt-6">
              <Button variant="outline" className="h-auto py-4 flex-col gap-2">
                <Plus className="w-6 h-6" />
                <span>Adicionar Horário Único</span>
              </Button>
              <Button variant="outline" className="h-auto py-4 flex-col gap-2">
                <CalendarIcon className="w-6 h-6" />
                <span>Criar Pacote Recorrente</span>
              </Button>
              <Button variant="outline" className="h-auto py-4 flex-col gap-2">
                <X className="w-6 h-6" />
                <span>Bloquear Período</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
