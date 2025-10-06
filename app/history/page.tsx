"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Calendar, Clock, Mail, Trash2, User, FileText, AlertCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Chatbot } from "@/components/chatbot"

interface AssessmentHistory {
  userData: {
    name: string
    email: string
  }
  answers: Record<string, number>
  timestamp: string
}

export default function HistoryPage() {
  const { toast } = useToast()
  const [history, setHistory] = useState<AssessmentHistory[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadHistory()
  }, [])

  const loadHistory = () => {
    const historyStr = localStorage.getItem("assessment-history")
    if (historyStr) {
      const data = JSON.parse(historyStr)
      setHistory(data.reverse()) // Show newest first
    }
    setLoading(false)
  }

  const handleDelete = (index: number) => {
    const newHistory = [...history]
    newHistory.splice(index, 1)
    localStorage.setItem("assessment-history", JSON.stringify(newHistory.reverse()))
    setHistory(newHistory)
    toast({
      title: "Berhasil dihapus",
      description: "Riwayat assessment telah dihapus",
    })
  }

  const handleClearAll = () => {
    localStorage.removeItem("assessment-history")
    setHistory([])
    toast({
      title: "Semua riwayat dihapus",
      description: "Semua riwayat assessment telah dihapus",
    })
  }

  const handleViewDetails = (assessment: AssessmentHistory) => {
    localStorage.setItem("current-assessment", JSON.stringify(assessment))
    window.location.href = "/results"
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
          <p className="text-muted-foreground">Memuat riwayat...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 bg-muted/20 px-4 py-12 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-5xl">
          <div className="mb-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="mb-2 text-3xl font-bold">Riwayat Assessment</h1>
                <p className="text-muted-foreground">Lihat semua hasil assessment yang pernah Anda lakukan</p>
              </div>
              {history.length > 0 && (
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" size="sm">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Hapus Semua
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Hapus Semua Riwayat?</AlertDialogTitle>
                      <AlertDialogDescription>
                        Tindakan ini tidak dapat dibatalkan. Semua riwayat assessment Anda akan dihapus secara permanen.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Batal</AlertDialogCancel>
                      <AlertDialogAction onClick={handleClearAll}>Hapus Semua</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              )}
            </div>
          </div>

          {history.length === 0 ? (
            <Card className="border-border">
              <CardContent className="flex flex-col items-center justify-center py-16">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                  <FileText className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Belum Ada Riwayat</h3>
                <p className="mb-6 text-center text-muted-foreground">
                  Anda belum melakukan assessment. Mulai sekarang untuk mendapatkan rekomendasi jurusan!
                </p>
                <Button asChild>
                  <Link href="/assessment">Mulai Assessment</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {history.map((item, index) => (
                <Card key={index} className="border-border transition-shadow hover:shadow-lg">
                  <CardHeader>
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex-1">
                        <div className="mb-2 flex items-center gap-2">
                          <Badge variant="secondary">Assessment #{history.length - index}</Badge>
                        </div>
                        <CardTitle className="mb-2">{item.userData.name}</CardTitle>
                        <CardDescription className="space-y-1">
                          <div className="flex items-center gap-2">
                            <Mail className="h-4 w-4" />
                            <span>{item.userData.email}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            <span>
                              {new Date(item.timestamp).toLocaleDateString("id-ID", {
                                weekday: "long",
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                              })}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            <span>{new Date(item.timestamp).toLocaleTimeString("id-ID")}</span>
                          </div>
                        </CardDescription>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleViewDetails(item)}
                          className="bg-transparent"
                        >
                          Lihat Detail
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Hapus Riwayat?</AlertDialogTitle>
                              <AlertDialogDescription>
                                Tindakan ini tidak dapat dibatalkan. Riwayat assessment ini akan dihapus secara
                                permanen.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Batal</AlertDialogCancel>
                              <AlertDialogAction onClick={() => handleDelete(index)}>Hapus</AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <User className="h-4 w-4" />
                      <span>{Object.keys(item.answers).length} pertanyaan dijawab</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {history.length > 0 && (
            <Card className="mt-8 border-border bg-gradient-to-br from-primary/5 to-primary/10">
              <CardContent className="p-8 text-center">
                <div className="mb-4 flex justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <AlertCircle className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <h3 className="mb-2 text-xl font-bold">Ingin Hasil yang Lebih Akurat?</h3>
                <p className="mb-6 text-muted-foreground">
                  Lakukan assessment ulang untuk mendapatkan rekomendasi yang lebih sesuai dengan kondisi terkini Anda
                </p>
                <Button asChild>
                  <Link href="/assessment">Ulangi Assessment</Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      <Footer />
      <Chatbot />
    </div>
  )
}
