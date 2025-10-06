import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { ArrowRight, Brain, Calculator, Target, TrendingUp } from "lucide-react"
import { CRITERIA, MAJORS } from "@/lib/majors-data"
import { Chatbot } from "@/components/chatbot"

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-border bg-gradient-to-b from-background to-muted/20 px-4 py-20 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-4xl text-center">
            <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight sm:text-5xl">
              Tentang Sistem Pakar Jurusan
            </h1>
            <p className="text-pretty text-lg text-muted-foreground leading-relaxed">
              Platform cerdas yang membantu siswa menemukan jurusan kuliah ideal menggunakan metode Simple Additive
              Weighting (SAW) yang telah terbukti akurat dan objektif.
            </p>
          </div>
        </section>

        {/* Metode SAW Section */}
        <section id="metode-saw" className="border-b border-border px-4 py-20 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-5xl">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold">Metode SAW (Simple Additive Weighting)</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Metode pengambilan keputusan multi-kriteria yang objektif dan terukur
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              <Card className="border-border">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Calculator className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Cara Kerja SAW</CardTitle>
                  <CardDescription className="leading-relaxed">
                    SAW bekerja dengan menormalisasi nilai setiap alternatif pada setiap kriteria, kemudian mengalikan
                    dengan bobot kriteria, dan menjumlahkan hasilnya untuk mendapatkan nilai preferensi akhir.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-border">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Keunggulan Metode</CardTitle>
                  <CardDescription className="leading-relaxed">
                    Metode SAW memberikan hasil yang objektif, mudah dipahami, dan dapat mempertimbangkan banyak
                    kriteria sekaligus dengan bobot yang berbeda-beda sesuai kepentingan.
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>

            <Card className="mt-8 border-border bg-muted/30">
              <CardHeader>
                <CardTitle>Rumus Perhitungan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="mb-2 font-semibold">1. Normalisasi Matriks</h4>
                  <div className="rounded-lg bg-background p-4 font-mono text-sm">
                    <p className="mb-2">Untuk kriteria benefit: r_ij = x_ij / max(x_ij)</p>
                    <p>Untuk kriteria cost: r_ij = min(x_ij) / x_ij</p>
                  </div>
                </div>
                <div>
                  <h4 className="mb-2 font-semibold">2. Nilai Preferensi</h4>
                  <div className="rounded-lg bg-background p-4 font-mono text-sm">
                    <p>V_i = Σ(w_j × r_ij)</p>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Di mana w_j adalah bobot kriteria dan r_ij adalah nilai normalisasi
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Kriteria Section */}
        <section id="kriteria" className="border-b border-border bg-muted/30 px-4 py-20 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-5xl">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold">Kriteria Penilaian</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Lima kriteria utama yang digunakan dalam menentukan rekomendasi jurusan
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {CRITERIA.map((criteria) => (
                <Card key={criteria.id} className="border-border">
                  <CardHeader>
                    <div className="mb-2 flex items-center justify-between">
                      <Brain className="h-6 w-6 text-primary" />
                      <span className="text-sm font-semibold text-primary">{(criteria.weight * 100).toFixed(0)}%</span>
                    </div>
                    <CardTitle className="text-lg">{criteria.name}</CardTitle>
                    <CardDescription>
                      Bobot: {(criteria.weight * 100).toFixed(0)}% • Tipe:{" "}
                      {criteria.type === "benefit" ? "Benefit" : "Cost"}
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Jurusan Section */}
        <section id="jurusan" className="border-b border-border px-4 py-20 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-5xl">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold">Daftar Jurusan</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {MAJORS.length} jurusan populer dari berbagai bidang studi
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {MAJORS.map((major) => (
                <Card key={major.id} className="border-border transition-shadow hover:shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-lg">{major.name}</CardTitle>
                    <CardDescription className="leading-relaxed">{major.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="border-b border-border bg-muted/30 px-4 py-20 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-3xl">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold">Pertanyaan Umum (FAQ)</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Jawaban untuk pertanyaan yang sering diajukan
              </p>
            </div>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>Apa itu metode SAW?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Simple Additive Weighting (SAW) adalah metode pengambilan keputusan multi-kriteria yang bekerja dengan
                  cara menormalisasi nilai setiap alternatif, mengalikan dengan bobot kriteria, dan menjumlahkan
                  hasilnya untuk mendapatkan nilai preferensi akhir.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger>Berapa lama waktu yang dibutuhkan untuk assessment?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Assessment terdiri dari 15 pertanyaan dan biasanya memakan waktu sekitar 5-10 menit untuk
                  diselesaikan. Pastikan Anda menjawab dengan jujur untuk hasil yang paling akurat.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger>Apakah hasil assessment akurat?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Hasil assessment menggunakan metode SAW yang telah terbukti objektif dan terukur. Namun, hasil ini
                  adalah rekomendasi berdasarkan jawaban Anda dan sebaiknya digunakan sebagai pertimbangan, bukan
                  keputusan final.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4">
                <AccordionTrigger>Apakah saya bisa mengulang assessment?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Ya, Anda dapat mengulang assessment kapan saja. Semua hasil akan tersimpan di halaman Riwayat sehingga
                  Anda dapat membandingkan hasil dari waktu ke waktu.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5">
                <AccordionTrigger>Apakah data saya aman?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Semua data assessment Anda disimpan secara lokal di browser Anda (localStorage) dan tidak dikirim ke
                  server. Data Anda sepenuhnya privat dan hanya dapat diakses oleh Anda.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6">
                <AccordionTrigger>Bagaimana cara menghapus riwayat assessment?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  Anda dapat menghapus riwayat assessment di halaman Riwayat. Tersedia opsi untuk menghapus satu per
                  satu atau menghapus semua riwayat sekaligus.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-4xl">
            <Card className="border-border bg-gradient-to-br from-primary/5 to-primary/10">
              <CardContent className="p-8 sm:p-12 text-center">
                <div className="mb-6 flex justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary">
                    <TrendingUp className="h-8 w-8 text-primary-foreground" />
                  </div>
                </div>
                <h2 className="mb-4 text-3xl font-bold">Siap Menemukan Jurusan Ideal Anda?</h2>
                <p className="mb-8 text-lg text-muted-foreground leading-relaxed">
                  Mulai assessment sekarang dan dapatkan rekomendasi jurusan yang paling sesuai dengan minat dan bakat
                  Anda
                </p>
                <Button asChild size="lg">
                  <Link href="/assessment">
                    Mulai Assessment
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
      <Chatbot />
    </div>
  )
}
