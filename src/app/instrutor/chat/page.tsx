"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  MessageCircle,
  Send,
  Image as ImageIcon,
  MapPin,
  Clock,
  AlertTriangle,
  Ban,
  CheckCheck,
  Camera,
  Smile
} from "lucide-react"
import Link from "next/link"

export default function ChatPage() {
  const [selectedConversation, setSelectedConversation] = useState<string | null>("1")
  const [messageInput, setMessageInput] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Dados mockados
  const conversations = [
    {
      id: "1",
      studentName: "Maria Silva",
      studentPhoto: null,
      lastMessage: "Obrigada pela aula!",
      lastMessageTime: "10:30",
      unreadCount: 0,
      isActive: true
    },
    {
      id: "2",
      studentName: "João Santos",
      studentPhoto: null,
      lastMessage: "Pode me buscar às 14h?",
      lastMessageTime: "09:15",
      unreadCount: 2,
      isActive: true
    },
    {
      id: "3",
      studentName: "Ana Costa",
      studentPhoto: null,
      lastMessage: "Confirmo para amanhã!",
      lastMessageTime: "Ontem",
      unreadCount: 0,
      isActive: true
    }
  ]

  const messages = [
    {
      id: "1",
      senderId: "student-1",
      senderName: "Maria Silva",
      messageType: "text",
      content: "Olá! Gostaria de agendar uma aula para amanhã",
      timestamp: "2024-01-22T09:00:00",
      isRead: true
    },
    {
      id: "2",
      senderId: "instructor-1",
      senderName: "Você",
      messageType: "text",
      content: "Olá Maria! Claro, tenho horários disponíveis. Qual horário prefere?",
      timestamp: "2024-01-22T09:02:00",
      isRead: true
    },
    {
      id: "3",
      senderId: "student-1",
      senderName: "Maria Silva",
      messageType: "text",
      content: "Pode ser às 10h?",
      timestamp: "2024-01-22T09:05:00",
      isRead: true
    },
    {
      id: "4",
      senderId: "instructor-1",
      senderName: "Você",
      messageType: "quick_reply",
      content: "Estou a caminho",
      timestamp: "2024-01-22T09:45:00",
      isRead: true
    },
    {
      id: "5",
      senderId: "student-1",
      senderName: "Maria Silva",
      messageType: "location",
      content: "Shopping Iguatemi, São Paulo - SP",
      metadata: {
        lat: -23.5505,
        lng: -46.6333
      },
      timestamp: "2024-01-22T09:50:00",
      isRead: true
    },
    {
      id: "6",
      senderId: "instructor-1",
      senderName: "Você",
      messageType: "quick_reply",
      content: "Cheguei",
      timestamp: "2024-01-22T10:00:00",
      isRead: true
    },
    {
      id: "7",
      senderId: "student-1",
      senderName: "Maria Silva",
      messageType: "text",
      content: "Obrigada pela aula! Foi excelente 😊",
      timestamp: "2024-01-22T11:30:00",
      isRead: true
    }
  ]

  const quickReplies = [
    { id: "1", text: "Estou a caminho", icon: Clock },
    { id: "2", text: "Atraso 10min", icon: Clock },
    { id: "3", text: "Cheguei", icon: CheckCheck }
  ]

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = () => {
    if (!messageInput.trim()) return
    // Implementar envio de mensagem
    console.log("Enviando mensagem:", messageInput)
    setMessageInput("")
  }

  const handleQuickReply = (text: string) => {
    // Implementar resposta rápida
    console.log("Resposta rápida:", text)
  }

  const handleSendLocation = () => {
    // Implementar envio de localização
    console.log("Enviando localização...")
  }

  const handleSendPhoto = () => {
    // Implementar envio de foto
    console.log("Enviando foto...")
  }

  const handleReport = () => {
    // Implementar denúncia
    console.log("Denunciando usuário...")
  }

  const handleBlock = () => {
    // Implementar bloqueio
    console.log("Bloqueando usuário...")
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
                <h1 className="text-2xl font-bold">Mensagens</h1>
                <p className="text-sm text-gray-600">Converse com seus alunos</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
          {/* Lista de Conversas */}
          <Card className="p-4 overflow-y-auto">
            <div className="flex items-center gap-2 mb-4">
              <MessageCircle className="w-5 h-5 text-blue-600" />
              <h2 className="text-lg font-bold">Conversas</h2>
            </div>

            <div className="space-y-2">
              {conversations.map((conversation) => (
                <button
                  key={conversation.id}
                  onClick={() => setSelectedConversation(conversation.id)}
                  className={`
                    w-full p-3 rounded-lg text-left transition-colors
                    ${selectedConversation === conversation.id 
                      ? 'bg-blue-100 border-2 border-blue-300' 
                      : 'bg-gray-50 hover:bg-gray-100'
                    }
                  `}
                >
                  <div className="flex items-start gap-3">
                    <div className="relative">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                        {conversation.studentName.charAt(0)}
                      </div>
                      {conversation.unreadCount > 0 && (
                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-xs text-white font-bold">
                          {conversation.unreadCount}
                        </div>
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <div className="font-semibold truncate">
                          {conversation.studentName}
                        </div>
                        <div className="text-xs text-gray-500">
                          {conversation.lastMessageTime}
                        </div>
                      </div>
                      <div className="text-sm text-gray-600 truncate">
                        {conversation.lastMessage}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </Card>

          {/* Área de Chat */}
          <Card className="lg:col-span-2 flex flex-col">
            {selectedConversation ? (
              <>
                {/* Cabeçalho do Chat */}
                <div className="p-4 border-b flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                      M
                    </div>
                    <div>
                      <div className="font-semibold">Maria Silva</div>
                      <div className="text-xs text-gray-500">Online</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <AlertTriangle className="w-4 h-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Denunciar Usuário</DialogTitle>
                          <DialogDescription>
                            Selecione o motivo da denúncia
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-3 mt-4">
                          <Button variant="outline" className="w-full justify-start" onClick={handleReport}>
                            Comportamento inadequado
                          </Button>
                          <Button variant="outline" className="w-full justify-start" onClick={handleReport}>
                            Spam ou fraude
                          </Button>
                          <Button variant="outline" className="w-full justify-start" onClick={handleReport}>
                            Linguagem ofensiva
                          </Button>
                          <Button variant="outline" className="w-full justify-start" onClick={handleReport}>
                            Outro motivo
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>

                    <Button variant="ghost" size="sm" onClick={handleBlock}>
                      <Ban className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Mensagens */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((message) => {
                    const isOwn = message.senderId.startsWith('instructor')
                    
                    return (
                      <div
                        key={message.id}
                        className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`max-w-[70%] ${isOwn ? 'order-2' : 'order-1'}`}>
                          {message.messageType === 'text' && (
                            <div
                              className={`
                                p-3 rounded-lg
                                ${isOwn 
                                  ? 'bg-blue-600 text-white' 
                                  : 'bg-gray-100 text-gray-900'
                                }
                              `}
                            >
                              {message.content}
                            </div>
                          )}

                          {message.messageType === 'quick_reply' && (
                            <div
                              className={`
                                p-3 rounded-lg border-2
                                ${isOwn 
                                  ? 'bg-blue-50 border-blue-300 text-blue-700' 
                                  : 'bg-green-50 border-green-300 text-green-700'
                                }
                              `}
                            >
                              <div className="flex items-center gap-2">
                                <CheckCheck className="w-4 h-4" />
                                <span className="font-medium">{message.content}</span>
                              </div>
                            </div>
                          )}

                          {message.messageType === 'location' && (
                            <div className="bg-gray-100 rounded-lg overflow-hidden">
                              <div className="h-32 bg-gray-300 flex items-center justify-center">
                                <MapPin className="w-8 h-8 text-gray-600" />
                              </div>
                              <div className="p-3">
                                <div className="flex items-start gap-2">
                                  <MapPin className="w-4 h-4 text-gray-600 flex-shrink-0 mt-0.5" />
                                  <div className="text-sm">{message.content}</div>
                                </div>
                                <Button size="sm" variant="link" className="mt-2 p-0 h-auto">
                                  Abrir no mapa
                                </Button>
                              </div>
                            </div>
                          )}

                          <div className={`text-xs text-gray-500 mt-1 ${isOwn ? 'text-right' : 'text-left'}`}>
                            {new Date(message.timestamp).toLocaleTimeString('pt-BR', { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                            {isOwn && message.isRead && (
                              <CheckCheck className="w-3 h-3 inline ml-1 text-blue-600" />
                            )}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                  <div ref={messagesEndRef} />
                </div>

                {/* Respostas Rápidas */}
                <div className="px-4 py-2 border-t bg-gray-50">
                  <div className="flex items-center gap-2 overflow-x-auto">
                    <span className="text-xs text-gray-600 whitespace-nowrap">Respostas rápidas:</span>
                    {quickReplies.map((reply) => {
                      const Icon = reply.icon
                      return (
                        <Button
                          key={reply.id}
                          size="sm"
                          variant="outline"
                          onClick={() => handleQuickReply(reply.text)}
                          className="whitespace-nowrap"
                        >
                          <Icon className="w-3 h-3 mr-1" />
                          {reply.text}
                        </Button>
                      )
                    })}
                  </div>
                </div>

                {/* Input de Mensagem */}
                <div className="p-4 border-t">
                  <div className="flex items-end gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleSendPhoto}
                      className="flex-shrink-0"
                    >
                      <Camera className="w-5 h-5" />
                    </Button>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleSendLocation}
                      className="flex-shrink-0"
                    >
                      <MapPin className="w-5 h-5" />
                    </Button>

                    <Input
                      placeholder="Digite sua mensagem..."
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault()
                          handleSendMessage()
                        }
                      }}
                      className="flex-1"
                    />

                    <Button
                      onClick={handleSendMessage}
                      disabled={!messageInput.trim()}
                      className="flex-shrink-0"
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-gray-500">
                <div className="text-center">
                  <MessageCircle className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p>Selecione uma conversa para começar</p>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}
