"use client"

import { useState, useMemo } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, GraduationCap, TrendingUp, Briefcase } from "lucide-react"
import { majors } from "@/lib/majors-data"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Chatbot } from "@/components/chatbot"

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredMajors = useMemo(() => {
    if (!searchQuery.trim()) return majors

    const query = searchQuery.toLowerCase()
    return majors.filter(
      (major) =>
        major.name.toLowerCase().includes(query) ||
        major.description.toLowerCase().includes(query) ||
        major.careers.some((career) => career.toLowerCase().includes(query)) ||
        major.skills.some((skill) => skill.toLowerCase().includes(query)),
    )
  }, [searchQuery])

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="border-b bg-muted/40 py-12 md:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Search className="h-6 w-6 text-primary" />
              </div>
              <h1 className="mb-4 text-balance text-4xl font-bold tracking-tight md:text-5xl">Cari Jurusan Kuliah</h1>
              <p className="text-pretty text-lg text-muted-foreground">
                Temukan jurusan yang sesuai dengan minat Anda. Cari berdasarkan nama jurusan, deskripsi, atau karir.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl">
              <div className="relative mb-8">
                <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Cari jurusan, karir, atau skill..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-12 pl-10 text-base"
                />
              </div>

              <div className="mb-6 flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  Ditemukan <span className="font-semibold text-foreground">{filteredMajors.length}</span> jurusan
                </p>
              </div>

              <div className="grid gap-6">
                {filteredMajors.map((major) => (
                  <Card key={major.id} className="transition-shadow hover:shadow-lg">
                    <CardHeader>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <CardTitle className="mb-2 text-xl">{major.name}</CardTitle>
                          <CardDescription className="text-base">{major.description}</CardDescription>
                        </div>
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                          <GraduationCap className="h-6 w-6 text-primary" />
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <div className="mb-2 flex items-center gap-2 text-sm font-medium">
                          <Briefcase className="h-4 w-4 text-muted-foreground" />
                          <span>Prospek Karir</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {major.careers.slice(0, 3).map((career, idx) => (
                            <Badge key={idx} variant="secondary">
                              {career}
                            </Badge>
                          ))}
                          {major.careers.length > 3 && (
                            <Badge variant="outline">+{major.careers.length - 3} lainnya</Badge>
                          )}
                        </div>
                      </div>

                      <div>
                        <div className="mb-2 flex items-center gap-2 text-sm font-medium">
                          <TrendingUp className="h-4 w-4 text-muted-foreground" />
                          <span>Skill yang Dibutuhkan</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {major.skills.slice(0, 4).map((skill, idx) => (
                            <Badge key={idx} variant="outline">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {filteredMajors.length === 0 && (
                  <Card className="py-12">
                    <CardContent className="text-center">
                      <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                        <Search className="h-8 w-8 text-muted-foreground" />
                      </div>
                      <h3 className="mb-2 text-lg font-semibold">Tidak ada hasil</h3>
                      <p className="mb-6 text-muted-foreground">
                        Tidak ditemukan jurusan yang sesuai dengan pencarian Anda.
                      </p>
                      <Button onClick={() => setSearchQuery("")} variant="outline">
                        Reset Pencarian
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </div>

              <div className="mt-12 rounded-lg border bg-card p-6 text-center">
                <h3 className="mb-2 text-lg font-semibold">Belum menemukan jurusan yang tepat?</h3>
                <p className="mb-4 text-muted-foreground">
                  Coba assessment kami untuk mendapatkan rekomendasi jurusan berdasarkan minat dan bakat Anda.
                </p>
                <Button asChild>
                  <Link href="/assessment">Mulai Assessment</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Chatbot />
    </div>
  )
}
