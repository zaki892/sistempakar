"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { MessageCircle, X, Send, Bot, User } from "lucide-react"
import { cn } from "@/lib/utils"
import { majors } from "@/lib/majors-data"

interface Message {
  id: string
  text: string
  sender: "user" | "bot"
  timestamp: Date
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Halo! Saya adalah konselor virtual untuk membantu Anda memilih jurusan kuliah. Anda bisa bertanya tentang jurusan, karir, atau minat Anda. Contoh: 'Saya suka teknologi dan logika, jurusan apa yang cocok?'",
      sender: "bot",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const generateResponse = (userInput: string): string => {
    const input = userInput.toLowerCase()

    // Check for greetings
    if (input.match(/^(hai|halo|hi|hello|hey)/)) {
      return "Halo! Ada yang bisa saya bantu tentang pemilihan jurusan kuliah?"
    }

    // Check for thanks
    if (input.match(/(terima kasih|thanks|makasih)/)) {
      return "Sama-sama! Jangan ragu untuk bertanya lagi jika ada yang ingin Anda ketahui."
    }

    // Technology related
    if (input.match(/(teknologi|komputer|coding|programming|software)/)) {
      return "Berdasarkan minat Anda di bidang teknologi, saya merekomendasikan jurusan seperti Teknik Informatika, Sistem Informasi, atau Teknik Komputer. Jurusan-jurusan ini cocok untuk Anda yang suka coding dan ingin berkarir di industri teknologi. Ingin tahu lebih detail tentang salah satu jurusan ini?"
    }

    // Business related
    if (input.match(/(bisnis|usaha|entrepreneur|manajemen|ekonomi)/)) {
      return "Untuk minat di bidang bisnis, jurusan yang cocok adalah Manajemen, Akuntansi, atau Ekonomi Pembangunan. Jurusan-jurusan ini akan membekali Anda dengan skill untuk mengelola bisnis, keuangan, dan strategi perusahaan. Apakah Anda tertarik dengan salah satu bidang ini?"
    }

    // Creative related
    if (input.match(/(kreatif|desain|seni|visual|gambar)/)) {
      return "Jika Anda memiliki jiwa kreatif, pertimbangkan jurusan seperti Desain Komunikasi Visual, Arsitektur, atau Desain Produk. Jurusan-jurusan ini cocok untuk mengembangkan kreativitas visual dan artistik Anda. Mau tahu lebih lanjut?"
    }

    // Communication related
    if (input.match(/(komunikasi|public speaking|media|jurnalis)/)) {
      return "Untuk Anda yang suka berkomunikasi, jurusan Ilmu Komunikasi, Hubungan Internasional, atau Psikologi bisa menjadi pilihan tepat. Jurusan-jurusan ini mengasah kemampuan komunikasi dan pemahaman tentang manusia. Tertarik untuk eksplorasi lebih jauh?"
    }

    // Logic and math related
    if (input.match(/(logika|matematika|analisis|data|statistik)/)) {
      return "Kemampuan logika dan analisis yang kuat cocok untuk jurusan seperti Teknik Informatika, Matematika, Statistika, atau Teknik Industri. Jurusan-jurusan ini membutuhkan pemikiran analitis dan problem solving yang baik. Ingin informasi lebih detail?"
    }

    // Health related
    if (input.match(/(kesehatan|medis|dokter|perawat|farmasi)/)) {
      return "Untuk bidang kesehatan, ada banyak pilihan seperti Kedokteran, Keperawatan, Farmasi, atau Kesehatan Masyarakat. Setiap jurusan memiliki fokus yang berbeda dalam dunia kesehatan. Apakah Anda tertarik dengan salah satu bidang ini?"
    }

    // Engineering related
    if (input.match(/(teknik|engineering|mesin|sipil|elektro)/)) {
      return "Bidang teknik sangat luas! Ada Teknik Sipil untuk konstruksi, Teknik Mesin untuk manufaktur, Teknik Elektro untuk kelistrikan, dan masih banyak lagi. Setiap jurusan teknik memiliki prospek karir yang cerah. Mau tahu lebih spesifik tentang salah satunya?"
    }

    // Specific major inquiry
    const majorMatch = majors.find((m) => input.includes(m.name.toLowerCase()))
    if (majorMatch) {
      return `${majorMatch.name}: ${majorMatch.description}\n\nProspek Karir: ${majorMatch.careers.slice(0, 3).join(", ")}\n\nSkill yang dibutuhkan: ${majorMatch.skills.slice(0, 3).join(", ")}\n\nApakah Anda ingin tahu lebih banyak tentang jurusan ini?`
    }

    // Confused or need assessment
    if (input.match(/(bingung|tidak tahu|ragu|help|bantuan)/)) {
      return "Tidak masalah jika Anda masih bingung! Saya sarankan Anda mencoba assessment kami yang akan menganalisis minat dan bakat Anda secara mendalam menggunakan metode SAW. Klik 'Mulai Tes' di menu untuk memulai. Atau, ceritakan lebih detail tentang minat Anda?"
    }

    // Default response
    return "Maaf, saya kurang memahami pertanyaan Anda. Coba ceritakan lebih spesifik tentang minat atau bakat Anda, atau tanyakan tentang jurusan tertentu. Anda juga bisa mencoba assessment kami untuk rekomendasi yang lebih akurat!"
  }

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")

    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: generateResponse(input),
        sender: "bot",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, botResponse])
    }, 500)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <>
      {/* Chatbot Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          size="icon"
          className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full shadow-lg"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      )}

      {/* Chatbot Window */}
      {isOpen && (
        <Card className="fixed bottom-6 right-6 z-50 flex h-[500px] w-[380px] flex-col shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b bg-primary p-4 text-primary-foreground">
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5" />
              <div>
                <h3 className="font-semibold">Konselor Virtual</h3>
                <p className="text-xs opacity-90">Online</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="text-primary-foreground">
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto p-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn("flex gap-2", message.sender === "user" ? "justify-end" : "justify-start")}
              >
                {message.sender === "bot" && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary">
                    <Bot className="h-4 w-4 text-primary-foreground" />
                  </div>
                )}
                <div
                  className={cn(
                    "max-w-[75%] rounded-lg px-3 py-2 text-sm",
                    message.sender === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
                  )}
                >
                  <p className="whitespace-pre-wrap">{message.text}</p>
                </div>
                {message.sender === "user" && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted">
                    <User className="h-4 w-4" />
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t p-4">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ketik pertanyaan Anda..."
                className="flex-1"
              />
              <Button onClick={handleSend} size="icon">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      )}
    </>
  )
}
