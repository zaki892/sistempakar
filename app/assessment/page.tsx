"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react"
import { QUESTIONS } from "@/lib/majors-data"
import { useToast } from "@/hooks/use-toast"

interface UserData {
  name: string
  email: string
}

interface Answers {
  [questionId: string]: number
}

export default function AssessmentPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [step, setStep] = useState<"user-info" | "questions">("user-info")
  const [userData, setUserData] = useState<UserData>({ name: "", email: "" })
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const currentQuestion = QUESTIONS[currentQuestionIndex]
  const progress = ((currentQuestionIndex + 1) / QUESTIONS.length) * 100

  const handleUserInfoSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!userData.name || !userData.email) {
      toast({
        title: "Data tidak lengkap",
        description: "Mohon isi nama dan email Anda",
        variant: "destructive",
      })
      return
    }
    setStep("questions")
  }

  const handleAnswerSelect = (value: string) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: Number.parseInt(value),
    }))
  }

  const handleNext = () => {
    if (!answers[currentQuestion.id]) {
      toast({
        title: "Belum dijawab",
        description: "Mohon pilih salah satu jawaban",
        variant: "destructive",
      })
      return
    }

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1)
    } else {
      handleSubmit()
    }
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1)
    }
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)

    // Simulate processing
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Store data in localStorage
    const assessmentData = {
      userData,
      answers,
      timestamp: new Date().toISOString(),
    }

    // Get existing history
    const historyStr = localStorage.getItem("assessment-history")
    const history = historyStr ? JSON.parse(historyStr) : []

    // Add new assessment
    history.push(assessmentData)
    localStorage.setItem("assessment-history", JSON.stringify(history))

    // Store current assessment for results page
    localStorage.setItem("current-assessment", JSON.stringify(assessmentData))

    toast({
      title: "Assessment selesai!",
      description: "Menghitung hasil rekomendasi...",
    })

    // Navigate to results
    router.push("/results")
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 bg-muted/20 px-4 py-12 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-3xl">
          {step === "user-info" ? (
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-2xl">Informasi Peserta</CardTitle>
                <CardDescription>Silakan isi data diri Anda untuk memulai assessment</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleUserInfoSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nama Lengkap</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Masukkan nama lengkap Anda"
                      value={userData.name}
                      onChange={(e) => setUserData((prev) => ({ ...prev, name: e.target.value }))}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="nama@email.com"
                      value={userData.email}
                      onChange={(e) => setUserData((prev) => ({ ...prev, email: e.target.value }))}
                      required
                    />
                  </div>

                  <div className="rounded-lg border border-border bg-muted/50 p-4">
                    <h4 className="mb-2 font-semibold">Informasi Assessment</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• Total pertanyaan: {QUESTIONS.length}</li>
                      <li>• Estimasi waktu: 5-10 menit</li>
                      <li>• Jawab dengan jujur untuk hasil terbaik</li>
                    </ul>
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    Mulai Assessment
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {/* Progress Bar */}
              <Card className="border-border">
                <CardContent className="pt-6">
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-medium">
                      Pertanyaan {currentQuestionIndex + 1} dari {QUESTIONS.length}
                    </span>
                    <span className="text-muted-foreground">{Math.round(progress)}%</span>
                  </div>
                  <Progress value={progress} className="h-2" />
                </CardContent>
              </Card>

              {/* Question Card */}
              <Card className="border-border">
                <CardHeader>
                  <div className="mb-2 text-sm font-medium text-primary">
                    {currentQuestion.criteriaId === "logical" && "Kemampuan Logika & Analitis"}
                    {currentQuestion.criteriaId === "creative" && "Kreativitas & Inovasi"}
                    {currentQuestion.criteriaId === "social" && "Kemampuan Sosial & Komunikasi"}
                    {currentQuestion.criteriaId === "technical" && "Kemampuan Teknis & Praktis"}
                    {currentQuestion.criteriaId === "interest" && "Minat Terhadap Bidang"}
                  </div>
                  <CardTitle className="text-xl leading-relaxed">{currentQuestion.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup
                    value={answers[currentQuestion.id]?.toString()}
                    onValueChange={handleAnswerSelect}
                    className="space-y-3"
                  >
                    {currentQuestion.options.map((option) => (
                      <div
                        key={option.value}
                        className="flex items-center space-x-3 rounded-lg border border-border p-4 transition-colors hover:bg-muted/50"
                      >
                        <RadioGroupItem value={option.value.toString()} id={`${currentQuestion.id}-${option.value}`} />
                        <Label
                          htmlFor={`${currentQuestion.id}-${option.value}`}
                          className="flex-1 cursor-pointer font-normal"
                        >
                          {option.label}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </CardContent>
              </Card>

              {/* Navigation Buttons */}
              <div className="flex gap-4">
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentQuestionIndex === 0}
                  className="flex-1 bg-transparent"
                >
                  <ArrowLeft className="mr-2 h-5 w-5" />
                  Sebelumnya
                </Button>
                <Button onClick={handleNext} disabled={isSubmitting} className="flex-1">
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Memproses...
                    </>
                  ) : currentQuestionIndex === QUESTIONS.length - 1 ? (
                    <>
                      Selesai
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </>
                  ) : (
                    <>
                      Selanjutnya
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </>
                  )}
                </Button>
              </div>

              {/* User Info Display */}
              <Card className="border-border bg-muted/30">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between text-sm">
                    <div>
                      <span className="text-muted-foreground">Peserta: </span>
                      <span className="font-medium">{userData.name}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">{userData.email}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
