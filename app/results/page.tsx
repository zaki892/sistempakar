"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Download, Share2, Trophy, TrendingUp, Award, CheckCircle2, FileText } from "lucide-react"
import { calculateSAW, formatPreferenceValue, getTopRecommendations, type SAWResult } from "@/lib/saw-algorithm"
import { CRITERIA, MAJORS, QUESTIONS } from "@/lib/majors-data"
import type { Alternative } from "@/lib/saw-algorithm"
import { useToast } from "@/hooks/use-toast"
import { Chatbot } from "@/components/chatbot"

interface AssessmentData {
  userData: {
    name: string
    email: string
  }
  answers: Record<string, number>
  timestamp: string
}

export default function ResultsPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [assessmentData, setAssessmentData] = useState<AssessmentData | null>(null)
  const [results, setResults] = useState<SAWResult[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Get assessment data from localStorage
    const dataStr = localStorage.getItem("current-assessment")
    if (!dataStr) {
      router.push("/assessment")
      return
    }

    const data: AssessmentData = JSON.parse(dataStr)
    setAssessmentData(data)

    // Calculate criteria scores from answers
    const criteriaScores: Record<string, number[]> = {}

    // Group answers by criteria
    QUESTIONS.forEach((question) => {
      const answer = data.answers[question.id]
      if (!criteriaScores[question.criteriaId]) {
        criteriaScores[question.criteriaId] = []
      }
      criteriaScores[question.criteriaId].push(answer)
    })

    // Calculate average score for each criteria
    const avgCriteriaScores: Record<string, number> = {}
    Object.keys(criteriaScores).forEach((criteriaId) => {
      const scores = criteriaScores[criteriaId]
      avgCriteriaScores[criteriaId] = scores.reduce((sum, score) => sum + score, 0) / scores.length
    })

    // Create alternatives with calculated values
    const alternatives: Alternative[] = MAJORS.map((major) => {
      // Assign values based on major characteristics
      // This is a simplified mapping - in real system, this would be more sophisticated
      const values: Record<string, number> = {}

      // Map each major to criteria scores based on their nature
      switch (major.id) {
        case "computer-science":
          values.logical = avgCriteriaScores.logical * 1.0
          values.creative = avgCriteriaScores.creative * 0.7
          values.social = avgCriteriaScores.social * 0.5
          values.technical = avgCriteriaScores.technical * 1.0
          values.interest = avgCriteriaScores.interest * 0.9
          break
        case "information-system":
          values.logical = avgCriteriaScores.logical * 0.8
          values.creative = avgCriteriaScores.creative * 0.6
          values.social = avgCriteriaScores.social * 0.8
          values.technical = avgCriteriaScores.technical * 0.8
          values.interest = avgCriteriaScores.interest * 0.85
          break
        case "electrical-engineering":
          values.logical = avgCriteriaScores.logical * 0.9
          values.creative = avgCriteriaScores.creative * 0.6
          values.social = avgCriteriaScores.social * 0.4
          values.technical = avgCriteriaScores.technical * 1.0
          values.interest = avgCriteriaScores.interest * 0.8
          break
        case "mechanical-engineering":
          values.logical = avgCriteriaScores.logical * 0.85
          values.creative = avgCriteriaScores.creative * 0.7
          values.social = avgCriteriaScores.social * 0.5
          values.technical = avgCriteriaScores.technical * 1.0
          values.interest = avgCriteriaScores.interest * 0.75
          break
        case "civil-engineering":
          values.logical = avgCriteriaScores.logical * 0.8
          values.creative = avgCriteriaScores.creative * 0.7
          values.social = avgCriteriaScores.social * 0.6
          values.technical = avgCriteriaScores.technical * 0.9
          values.interest = avgCriteriaScores.interest * 0.7
          break
        case "architecture":
          values.logical = avgCriteriaScores.logical * 0.7
          values.creative = avgCriteriaScores.creative * 1.0
          values.social = avgCriteriaScores.social * 0.6
          values.technical = avgCriteriaScores.technical * 0.8
          values.interest = avgCriteriaScores.interest * 0.85
          break
        case "management":
          values.logical = avgCriteriaScores.logical * 0.7
          values.creative = avgCriteriaScores.creative * 0.8
          values.social = avgCriteriaScores.social * 1.0
          values.technical = avgCriteriaScores.technical * 0.5
          values.interest = avgCriteriaScores.interest * 0.8
          break
        case "accounting":
          values.logical = avgCriteriaScores.logical * 0.9
          values.creative = avgCriteriaScores.creative * 0.5
          values.social = avgCriteriaScores.social * 0.7
          values.technical = avgCriteriaScores.technical * 0.6
          values.interest = avgCriteriaScores.interest * 0.75
          break
        case "psychology":
          values.logical = avgCriteriaScores.logical * 0.6
          values.creative = avgCriteriaScores.creative * 0.7
          values.social = avgCriteriaScores.social * 1.0
          values.technical = avgCriteriaScores.technical * 0.4
          values.interest = avgCriteriaScores.interest * 0.85
          break
        case "communication":
          values.logical = avgCriteriaScores.logical * 0.5
          values.creative = avgCriteriaScores.creative * 0.9
          values.social = avgCriteriaScores.social * 1.0
          values.technical = avgCriteriaScores.technical * 0.6
          values.interest = avgCriteriaScores.interest * 0.8
          break
        case "law":
          values.logical = avgCriteriaScores.logical * 0.9
          values.creative = avgCriteriaScores.creative * 0.6
          values.social = avgCriteriaScores.social * 0.9
          values.technical = avgCriteriaScores.technical * 0.4
          values.interest = avgCriteriaScores.interest * 0.75
          break
        case "medicine":
          values.logical = avgCriteriaScores.logical * 0.9
          values.creative = avgCriteriaScores.creative * 0.6
          values.social = avgCriteriaScores.social * 0.8
          values.technical = avgCriteriaScores.technical * 0.9
          values.interest = avgCriteriaScores.interest * 0.9
          break
        case "pharmacy":
          values.logical = avgCriteriaScores.logical * 0.85
          values.creative = avgCriteriaScores.creative * 0.5
          values.social = avgCriteriaScores.social * 0.7
          values.technical = avgCriteriaScores.technical * 0.8
          values.interest = avgCriteriaScores.interest * 0.8
          break
        case "design":
          values.logical = avgCriteriaScores.logical * 0.6
          values.creative = avgCriteriaScores.creative * 1.0
          values.social = avgCriteriaScores.social * 0.7
          values.technical = avgCriteriaScores.technical * 0.8
          values.interest = avgCriteriaScores.interest * 0.9
          break
        case "education":
          values.logical = avgCriteriaScores.logical * 0.6
          values.creative = avgCriteriaScores.creative * 0.8
          values.social = avgCriteriaScores.social * 1.0
          values.technical = avgCriteriaScores.technical * 0.5
          values.interest = avgCriteriaScores.interest * 0.85
          break
        default:
          // Default values
          Object.keys(avgCriteriaScores).forEach((key) => {
            values[key] = avgCriteriaScores[key]
          })
      }

      return {
        ...major,
        values,
      }
    })

    // Calculate SAW results
    const sawResults = calculateSAW(alternatives, CRITERIA)
    setResults(sawResults)
    setLoading(false)
  }, [router])

  const handleDownload = () => {
    if (!assessmentData || results.length === 0) return

    const topResults = getTopRecommendations(results, 5)
    const content = `
HASIL ASSESSMENT SISTEM PAKAR JURUSAN KULIAH
============================================

Nama: ${assessmentData.userData.name}
Email: ${assessmentData.userData.email}
Tanggal: ${new Date(assessmentData.timestamp).toLocaleString("id-ID")}

TOP 5 REKOMENDASI JURUSAN:
${topResults
  .map(
    (result, index) => `
${index + 1}. ${result.alternativeName}
   Skor: ${formatPreferenceValue(result.preferenceValue)}
   Ranking: #${result.rank}
`,
  )
  .join("")}

Metode: Simple Additive Weighting (SAW)
    `

    const blob = new Blob([content], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `hasil-assessment-${Date.now()}.txt`
    a.click()
    URL.revokeObjectURL(url)

    toast({
      title: "Berhasil!",
      description: "Hasil assessment telah diunduh",
    })
  }

  const handleDownloadPDF = () => {
    if (!assessmentData || results.length === 0) return

    const topResults = getTopRecommendations(results, 5)

    // Create HTML content for PDF
    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Hasil Assessment</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 40px; line-height: 1.6; }
    h1 { color: #000; border-bottom: 3px solid #000; padding-bottom: 10px; }
    h2 { color: #333; margin-top: 30px; }
    .header { margin-bottom: 30px; }
    .info { background: #f5f5f5; padding: 15px; border-radius: 5px; margin-bottom: 20px; }
    .result { border: 1px solid #ddd; padding: 15px; margin-bottom: 15px; border-radius: 5px; }
    .rank { background: #000; color: white; padding: 5px 10px; border-radius: 3px; display: inline-block; }
    .score { font-size: 24px; font-weight: bold; color: #000; }
    table { width: 100%; border-collapse: collapse; margin-top: 20px; }
    th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
    th { background: #f5f5f5; font-weight: bold; }
  </style>
</head>
<body>
  <div class="header">
    <h1>HASIL ASSESSMENT SISTEM PAKAR JURUSAN KULIAH</h1>
    <div class="info">
      <p><strong>Nama:</strong> ${assessmentData.userData.name}</p>
      <p><strong>Email:</strong> ${assessmentData.userData.email}</p>
      <p><strong>Tanggal:</strong> ${new Date(assessmentData.timestamp).toLocaleString("id-ID")}</p>
      <p><strong>Metode:</strong> Simple Additive Weighting (SAW)</p>
    </div>
  </div>

  <h2>Top 5 Rekomendasi Jurusan</h2>
  ${topResults
    .map((result, index) => {
      const major = MAJORS.find((m) => m.id === result.alternativeId)
      return `
    <div class="result">
      <span class="rank">Rank #${result.rank}</span>
      <h3>${result.alternativeName}</h3>
      <p>${major?.description || ""}</p>
      <p class="score">Skor: ${formatPreferenceValue(result.preferenceValue)}</p>
    </div>
    `
    })
    .join("")}

  <h2>Detail Perhitungan SAW</h2>
  <table>
    <thead>
      <tr>
        <th>Jurusan</th>
        ${CRITERIA.map((c) => `<th>${c.name}</th>`).join("")}
        <th>Skor Akhir</th>
      </tr>
    </thead>
    <tbody>
      ${topResults
        .map(
          (result) => `
        <tr>
          <td>${result.alternativeName}</td>
          ${CRITERIA.map((c) => `<td>${(result.normalizedValues[c.id] * 100).toFixed(0)}%</td>`).join("")}
          <td><strong>${formatPreferenceValue(result.preferenceValue)}</strong></td>
        </tr>
      `,
        )
        .join("")}
    </tbody>
  </table>

  <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #ddd; text-align: center; color: #666;">
    <p>Dokumen ini dibuat oleh Sistem Pakar Pemilihan Jurusan Kuliah</p>
  </div>
</body>
</html>
    `

    // Create blob and download
    const blob = new Blob([htmlContent], { type: "text/html" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `hasil-assessment-${Date.now()}.html`
    a.click()
    URL.revokeObjectURL(url)

    toast({
      title: "Berhasil!",
      description:
        "Hasil assessment telah diunduh dalam format HTML (dapat dibuka di browser dan di-print sebagai PDF)",
    })
  }

  const handleShare = () => {
    if (!assessmentData || results.length === 0) return

    const topResult = results[0]
    const text = `Saya baru saja menyelesaikan assessment jurusan kuliah! Rekomendasi teratas saya adalah ${topResult.alternativeName} dengan skor ${formatPreferenceValue(topResult.preferenceValue)}. Coba juga di Sistem Pakar Jurusan!`

    if (navigator.share) {
      navigator
        .share({
          title: "Hasil Assessment Jurusan",
          text: text,
        })
        .catch(() => {})
    } else {
      navigator.clipboard.writeText(text)
      toast({
        title: "Disalin!",
        description: "Teks telah disalin ke clipboard",
      })
    }
  }

  if (loading || !assessmentData) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
          <p className="text-muted-foreground">Menghitung hasil...</p>
        </div>
      </div>
    )
  }

  const topRecommendations = getTopRecommendations(results, 3)

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 bg-muted/20 px-4 py-12 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          {/* Header Section */}
          <div className="mb-8">
            <Button variant="ghost" asChild className="mb-4">
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Kembali ke Beranda
              </Link>
            </Button>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="mb-2 text-3xl font-bold">Hasil Assessment</h1>
                <p className="text-muted-foreground">
                  Halo, <span className="font-medium text-foreground">{assessmentData.userData.name}</span>! Berikut
                  adalah rekomendasi jurusan untuk Anda.
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={handleShare} className="bg-transparent">
                  <Share2 className="mr-2 h-4 w-4" />
                  Bagikan
                </Button>
                <Button variant="outline" size="sm" onClick={handleDownload} className="bg-transparent">
                  <Download className="mr-2 h-4 w-4" />
                  TXT
                </Button>
                <Button variant="outline" size="sm" onClick={handleDownloadPDF} className="bg-transparent">
                  <FileText className="mr-2 h-4 w-4" />
                  PDF
                </Button>
              </div>
            </div>
          </div>

          {/* Top 3 Recommendations */}
          <div className="mb-8">
            <h2 className="mb-4 text-2xl font-bold">Top 3 Rekomendasi Jurusan</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {topRecommendations.map((result, index) => {
                const major = MAJORS.find((m) => m.id === result.alternativeId)
                const icons = [Trophy, Award, TrendingUp]
                const Icon = icons[index]
                const colors = ["text-yellow-500", "text-gray-400", "text-amber-600"]

                return (
                  <Card key={result.alternativeId} className="border-border transition-shadow hover:shadow-lg">
                    <CardHeader>
                      <div className="mb-4 flex items-center justify-between">
                        <Badge variant={index === 0 ? "default" : "secondary"} className="text-sm">
                          Rank #{result.rank}
                        </Badge>
                        <Icon className={`h-6 w-6 ${colors[index]}`} />
                      </div>
                      <CardTitle className="text-xl">{result.alternativeName}</CardTitle>
                      <CardDescription className="leading-relaxed">{major?.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div>
                          <div className="mb-2 flex items-center justify-between text-sm">
                            <span className="font-medium">Skor Kesesuaian</span>
                            <span className="text-primary font-semibold">
                              {formatPreferenceValue(result.preferenceValue)}
                            </span>
                          </div>
                          <Progress value={result.preferenceValue * 100} className="h-2" />
                        </div>

                        <div className="space-y-2 text-sm">
                          {CRITERIA.map((criteria) => (
                            <div key={criteria.id} className="flex items-center justify-between">
                              <span className="text-muted-foreground">{criteria.name}</span>
                              <span className="font-medium">
                                {(result.normalizedValues[criteria.id] * 100).toFixed(0)}%
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>

          {/* Detailed Results */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Hasil Lengkap Semua Jurusan</CardTitle>
              <CardDescription>Daftar lengkap semua jurusan yang dianalisis dengan metode SAW</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="list" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="list">Daftar</TabsTrigger>
                  <TabsTrigger value="details">Detail Perhitungan</TabsTrigger>
                </TabsList>

                <TabsContent value="list" className="space-y-4 mt-6">
                  {results.map((result) => {
                    const major = MAJORS.find((m) => m.id === result.alternativeId)
                    return (
                      <div
                        key={result.alternativeId}
                        className="flex flex-col gap-4 rounded-lg border border-border p-4 transition-colors hover:bg-muted/50 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="flex-1">
                          <div className="mb-1 flex items-center gap-2">
                            <Badge variant="outline" className="text-xs">
                              #{result.rank}
                            </Badge>
                            <h3 className="font-semibold">{result.alternativeName}</h3>
                          </div>
                          <p className="text-sm text-muted-foreground">{major?.description}</p>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <div className="text-sm text-muted-foreground">Skor</div>
                            <div className="text-lg font-bold text-primary">
                              {formatPreferenceValue(result.preferenceValue)}
                            </div>
                          </div>
                          {result.rank <= 3 && <CheckCircle2 className="h-5 w-5 text-primary" />}
                        </div>
                      </div>
                    )
                  })}
                </TabsContent>

                <TabsContent value="details" className="mt-6">
                  <div className="space-y-6">
                    <div className="rounded-lg border border-border bg-muted/30 p-4">
                      <h3 className="mb-4 font-semibold">Bobot Kriteria</h3>
                      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {CRITERIA.map((criteria) => (
                          <div
                            key={criteria.id}
                            className="flex items-center justify-between rounded-lg bg-background p-3"
                          >
                            <span className="text-sm">{criteria.name}</span>
                            <Badge variant="secondary">{(criteria.weight * 100).toFixed(0)}%</Badge>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="p-3 text-left font-semibold">Jurusan</th>
                            {CRITERIA.map((criteria) => (
                              <th key={criteria.id} className="p-3 text-center font-semibold">
                                {criteria.name.split(" ")[0]}
                              </th>
                            ))}
                            <th className="p-3 text-center font-semibold">Skor Akhir</th>
                          </tr>
                        </thead>
                        <tbody>
                          {results.map((result) => (
                            <tr key={result.alternativeId} className="border-b border-border hover:bg-muted/50">
                              <td className="p-3 font-medium">{result.alternativeName}</td>
                              {CRITERIA.map((criteria) => (
                                <td key={criteria.id} className="p-3 text-center">
                                  {(result.normalizedValues[criteria.id] * 100).toFixed(0)}%
                                </td>
                              ))}
                              <td className="p-3 text-center font-bold text-primary">
                                {formatPreferenceValue(result.preferenceValue)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* CTA Section */}
          <Card className="mt-8 border-border bg-gradient-to-br from-primary/5 to-primary/10">
            <CardContent className="p-8 text-center">
              <h3 className="mb-2 text-xl font-bold">Ingin Mencoba Lagi?</h3>
              <p className="mb-6 text-muted-foreground">
                Anda dapat mengulang assessment untuk mendapatkan hasil yang lebih akurat
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                <Button asChild>
                  <Link href="/assessment">Ulangi Assessment</Link>
                </Button>
                <Button asChild variant="outline" className="bg-transparent">
                  <Link href="/history">Lihat Riwayat</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
      <Chatbot />
    </div>
  )
}
