"use client"

import { AdminGuard } from "@/components/admin-guard"
import { AdminLayout } from "@/components/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Eye, Trash2, Search, Download } from "lucide-react"
import { useState, useEffect } from "react"
import { useToast } from "@/hooks/use-toast"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

interface AssessmentResult {
  id: string
  userName: string
  date: string
  results: any[]
  answers: Record<string, number>
}

export default function UsersManagementPage() {
  const [assessments, setAssessments] = useState<AssessmentResult[]>([])
  const [filteredAssessments, setFilteredAssessments] = useState<AssessmentResult[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedAssessment, setSelectedAssessment] = useState<AssessmentResult | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    const history = JSON.parse(localStorage.getItem("assessmentHistory") || "[]")
    setAssessments(history)
    setFilteredAssessments(history)
  }, [])

  useEffect(() => {
    if (searchQuery.trim()) {
      const filtered = assessments.filter((a) => a.userName.toLowerCase().includes(searchQuery.toLowerCase()))
      setFilteredAssessments(filtered)
    } else {
      setFilteredAssessments(assessments)
    }
  }, [searchQuery, assessments])

  const handleView = (assessment: AssessmentResult) => {
    setSelectedAssessment(assessment)
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    const updated = assessments.filter((a) => a.id !== id)
    setAssessments(updated)
    setFilteredAssessments(updated)
    localStorage.setItem("assessmentHistory", JSON.stringify(updated))
    toast({ title: "Berhasil", description: "Data pengguna berhasil dihapus" })
  }

  const handleExport = () => {
    const csv = [
      ["Nama", "Tanggal", "Jurusan Rekomendasi", "Skor"].join(","),
      ...assessments.map((a) =>
        [
          a.userName,
          new Date(a.date).toLocaleDateString("id-ID"),
          a.results[0]?.name || "-",
          a.results[0]?.score.toFixed(4) || "-",
        ].join(","),
      ),
    ].join("\n")

    const blob = new Blob([csv], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `data-pengguna-${new Date().toISOString().split("T")[0]}.csv`
    link.click()
    toast({ title: "Berhasil", description: "Data berhasil diexport ke CSV" })
  }

  const getRadarData = (answers: Record<string, number>) => {
    const criteria = {
      technology: 0,
      logic: 0,
      creativity: 0,
      communication: 0,
      business: 0,
    }

    Object.entries(answers).forEach(([key, value]) => {
      const qNum = Number.parseInt(key.replace("q", ""))
      if (qNum >= 1 && qNum <= 3) criteria.technology += value
      else if (qNum >= 4 && qNum <= 6) criteria.logic += value
      else if (qNum >= 7 && qNum <= 9) criteria.creativity += value
      else if (qNum >= 10 && qNum <= 12) criteria.communication += value
      else if (qNum >= 13 && qNum <= 15) criteria.business += value
    })

    return [
      { criteria: "Teknologi", value: criteria.technology },
      { criteria: "Logika", value: criteria.logic },
      { criteria: "Kreativitas", value: criteria.creativity },
      { criteria: "Komunikasi", value: criteria.communication },
      { criteria: "Bisnis", value: criteria.business },
    ]
  }

  return (
    <AdminGuard>
      <AdminLayout>
        <div className="space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Kelola Pengguna</h1>
              <p className="text-muted-foreground">Lihat dan kelola data pengguna yang telah melakukan tes</p>
            </div>
            <Button onClick={handleExport}>
              <Download className="mr-2 h-4 w-4" />
              Export CSV
            </Button>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Cari berdasarkan nama..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Daftar Pengguna</CardTitle>
              <CardDescription>Total: {filteredAssessments.length} hasil tes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredAssessments.map((assessment) => (
                  <div key={assessment.id} className="flex items-center justify-between rounded-lg border p-4">
                    <div className="flex-1">
                      <h3 className="font-semibold">{assessment.userName}</h3>
                      <p className="text-sm text-muted-foreground">
                        {new Date(assessment.date).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                      {assessment.results[0] && (
                        <div className="mt-2">
                          <Badge>{assessment.results[0].name}</Badge>
                          <span className="ml-2 text-xs text-muted-foreground">
                            Skor: {assessment.results[0].score.toFixed(4)}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleView(assessment)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleDelete(assessment.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
                {filteredAssessments.length === 0 && (
                  <div className="py-8 text-center text-muted-foreground">
                    {searchQuery ? "Tidak ada hasil yang sesuai" : "Belum ada data pengguna"}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Detail Hasil Tes</DialogTitle>
                <DialogDescription>
                  {selectedAssessment?.userName} -{" "}
                  {selectedAssessment &&
                    new Date(selectedAssessment.date).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                </DialogDescription>
              </DialogHeader>
              {selectedAssessment && (
                <div className="space-y-6">
                  <div>
                    <h3 className="mb-3 font-semibold">Visualisasi Minat & Bakat</h3>
                    <ChartContainer
                      config={{
                        value: {
                          label: "Nilai",
                          color: "hsl(var(--chart-1))",
                        },
                      }}
                      className="h-[300px]"
                    >
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart data={getRadarData(selectedAssessment.answers)}>
                          <PolarGrid />
                          <PolarAngleAxis dataKey="criteria" />
                          <PolarRadiusAxis angle={90} domain={[0, 15]} />
                          <Radar
                            name="Nilai"
                            dataKey="value"
                            stroke="hsl(var(--chart-1))"
                            fill="hsl(var(--chart-1))"
                            fillOpacity={0.6}
                          />
                          <ChartTooltip content={<ChartTooltipContent />} />
                        </RadarChart>
                      </ResponsiveContainer>
                    </ChartContainer>
                  </div>

                  <div>
                    <h3 className="mb-3 font-semibold">Top 3 Rekomendasi Jurusan</h3>
                    <div className="space-y-3">
                      {selectedAssessment.results.slice(0, 3).map((result, idx) => (
                        <div key={idx} className="flex items-center justify-between rounded-lg border p-3">
                          <div className="flex items-center gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                              {idx + 1}
                            </div>
                            <div>
                              <p className="font-medium">{result.name}</p>
                              <p className="text-xs text-muted-foreground">Skor: {result.score.toFixed(4)}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </AdminLayout>
    </AdminGuard>
  )
}
