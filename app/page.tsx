import Link from "next/link"
import { ArrowRight, Brain, TrendingUp, Users, CheckCircle, Sparkles, GraduationCap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Chatbot } from "@/components/chatbot"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-background to-muted/20 px-4 py-20 sm:px-6 lg:px-8 lg:py-32">
          <div className="container mx-auto">
            <div className="mx-auto max-w-4xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-4 py-2 text-sm">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="font-medium">Sistem Pakar Berbasis Metode SAW</span>
              </div>

              <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Temukan Jurusan Kuliah yang{" "}
                <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                  Tepat untuk Anda
                </span>
              </h1>

              <p className="mb-10 text-pretty text-lg text-muted-foreground sm:text-xl leading-relaxed">
                Platform cerdas yang membantu Anda menemukan jurusan kuliah ideal berdasarkan minat dan bakat
                menggunakan metode Simple Additive Weighting (SAW) yang akurat dan terpercaya.
              </p>

              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button asChild size="lg" className="w-full sm:w-auto">
                  <Link href="/assessment">
                    Mulai Tes Sekarang
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="w-full sm:w-auto bg-transparent">
                  <Link href="/about">Pelajari Lebih Lanjut</Link>
                </Button>
              </div>

              <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>15+ Jurusan Tersedia</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Metode SAW Teruji</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Hasil Akurat</span>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute -top-24 right-0 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute -bottom-24 left-0 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
        </section>

        {/* Features Section */}
        <section className="border-b border-border px-4 py-20 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <div className="mx-auto mb-16 max-w-3xl text-center">
              <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
                Mengapa Memilih Sistem Kami?
              </h2>
              <p className="text-pretty text-lg text-muted-foreground leading-relaxed">
                Kami menggunakan teknologi dan metodologi terkini untuk memberikan rekomendasi yang paling sesuai dengan
                profil Anda.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <Card className="border-border transition-shadow hover:shadow-lg">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Brain className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Metode SAW Terpercaya</CardTitle>
                  <CardDescription className="leading-relaxed">
                    Menggunakan Simple Additive Weighting, metode pengambilan keputusan multi-kriteria yang telah
                    terbukti akurat dan objektif.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-border transition-shadow hover:shadow-lg">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <TrendingUp className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Analisis Komprehensif</CardTitle>
                  <CardDescription className="leading-relaxed">
                    Mengevaluasi 5 kriteria utama: kemampuan logika, kreativitas, sosial, teknis, dan minat untuk hasil
                    yang menyeluruh.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-border transition-shadow hover:shadow-lg">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Rekomendasi Personal</CardTitle>
                  <CardDescription className="leading-relaxed">
                    Setiap hasil disesuaikan dengan profil unik Anda, memberikan rekomendasi jurusan yang paling cocok
                    dengan potensi Anda.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-border transition-shadow hover:shadow-lg">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <GraduationCap className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>15+ Jurusan Populer</CardTitle>
                  <CardDescription className="leading-relaxed">
                    Database lengkap mencakup jurusan dari berbagai bidang: teknologi, bisnis, kesehatan, seni, dan
                    sosial humaniora.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-border transition-shadow hover:shadow-lg">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <CheckCircle className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Proses Cepat & Mudah</CardTitle>
                  <CardDescription className="leading-relaxed">
                    Hanya butuh 5-10 menit untuk menyelesaikan assessment dan mendapatkan rekomendasi jurusan yang
                    tepat.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-border transition-shadow hover:shadow-lg">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Sparkles className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Riwayat Tersimpan</CardTitle>
                  <CardDescription className="leading-relaxed">
                    Semua hasil tes Anda tersimpan dan dapat diakses kapan saja untuk perbandingan dan evaluasi lebih
                    lanjut.
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="border-b border-border bg-muted/30 px-4 py-20 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <div className="mx-auto mb-16 max-w-3xl text-center">
              <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight sm:text-4xl">Cara Kerja Sistem</h2>
              <p className="text-pretty text-lg text-muted-foreground leading-relaxed">
                Proses sederhana dalam 4 langkah untuk menemukan jurusan ideal Anda
              </p>
            </div>

            <div className="mx-auto max-w-5xl">
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                <div className="relative">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                    1
                  </div>
                  <h3 className="mb-2 text-xl font-semibold">Isi Data Diri</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Masukkan informasi dasar seperti nama dan email untuk memulai assessment.
                  </p>
                </div>

                <div className="relative">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                    2
                  </div>
                  <h3 className="mb-2 text-xl font-semibold">Jawab Pertanyaan</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Selesaikan 15 pertanyaan tentang minat, bakat, dan preferensi Anda dengan jujur.
                  </p>
                </div>

                <div className="relative">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                    3
                  </div>
                  <h3 className="mb-2 text-xl font-semibold">Analisis SAW</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Sistem menghitung menggunakan algoritma SAW untuk menentukan jurusan terbaik.
                  </p>
                </div>

                <div className="relative">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                    4
                  </div>
                  <h3 className="mb-2 text-xl font-semibold">Terima Hasil</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Dapatkan rekomendasi jurusan lengkap dengan skor dan penjelasan detail.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <Card className="border-border bg-gradient-to-br from-primary/5 to-primary/10">
              <CardContent className="p-8 sm:p-12 lg:p-16">
                <div className="mx-auto max-w-3xl text-center">
                  <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
                    Siap Menemukan Jurusan Impian Anda?
                  </h2>
                  <p className="mb-8 text-pretty text-lg text-muted-foreground leading-relaxed">
                    Mulai perjalanan Anda menuju masa depan yang cerah dengan menemukan jurusan kuliah yang paling
                    sesuai dengan minat dan bakat Anda.
                  </p>
                  <Button asChild size="lg" className="w-full sm:w-auto">
                    <Link href="/assessment">
                      Mulai Assessment Gratis
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Stats Section */}
        <section className="border-t border-border bg-muted/30 px-4 py-12 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <div className="grid gap-8 text-center md:grid-cols-3">
              <div>
                <div className="mb-2 text-4xl font-bold text-primary">15+</div>
                <div className="text-sm text-muted-foreground">Jurusan Tersedia</div>
              </div>
              <div>
                <div className="mb-2 text-4xl font-bold text-primary">5</div>
                <div className="text-sm text-muted-foreground">Kriteria Penilaian</div>
              </div>
              <div>
                <div className="mb-2 text-4xl font-bold text-primary">100%</div>
                <div className="text-sm text-muted-foreground">Gratis & Akurat</div>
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
