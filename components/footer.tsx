import Link from "next/link"
import { GraduationCap, Mail, MapPin, Phone } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <GraduationCap className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-lg font-semibold">Sistem Pakar Jurusan</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Platform cerdas untuk membantu Anda menemukan jurusan kuliah yang tepat berdasarkan minat dan bakat
              menggunakan metode SAW.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Navigasi</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-muted-foreground transition-colors hover:text-primary">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/assessment" className="text-muted-foreground transition-colors hover:text-primary">
                  Mulai Tes
                </Link>
              </li>
              <li>
                <Link href="/history" className="text-muted-foreground transition-colors hover:text-primary">
                  Riwayat Tes
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground transition-colors hover:text-primary">
                  Tentang Kami
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Sumber Daya</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about#metode-saw" className="text-muted-foreground transition-colors hover:text-primary">
                  Metode SAW
                </Link>
              </li>
              <li>
                <Link href="/about#kriteria" className="text-muted-foreground transition-colors hover:text-primary">
                  Kriteria Penilaian
                </Link>
              </li>
              <li>
                <Link href="/about#jurusan" className="text-muted-foreground transition-colors hover:text-primary">
                  Daftar Jurusan
                </Link>
              </li>
              <li>
                <Link href="/about#faq" className="text-muted-foreground transition-colors hover:text-primary">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold">Kontak</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-muted-foreground">
                <Mail className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>info@sistempakar.edu</span>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <Phone className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>Jakarta, Indonesia</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-muted-foreground">© {currentYear} Sistem Pakar Jurusan. All rights reserved.</p>
            <div className="flex gap-6 text-sm">
              <Link href="/privacy" className="text-muted-foreground transition-colors hover:text-primary">
                Kebijakan Privasi
              </Link>
              <Link href="/terms" className="text-muted-foreground transition-colors hover:text-primary">
                Syarat & Ketentuan
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
