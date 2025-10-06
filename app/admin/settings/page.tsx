"use client"

import { AdminGuard } from "@/components/admin-guard"
import { AdminLayout } from "@/components/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, Upload, Trash2, Database } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useState } from "react"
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

export default function SettingsPage() {
  const { toast } = useToast()
  const [isExporting, setIsExporting] = useState(false)

  const handleBackup = () => {
    setIsExporting(true)
    try {
      const data = {
        criteria: localStorage.getItem("criteria"),
        majors: localStorage.getItem("majors"),
        assessmentHistory: localStorage.getItem("assessmentHistory"),
        exportDate: new Date().toISOString(),
      }

      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })
      const url = URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.href = url
      link.download = `backup-${new Date().toISOString().split("T")[0]}.json`
      link.click()

      toast({ title: "Berhasil", description: "Backup database berhasil diunduh" })
    } catch (error) {
      toast({ title: "Error", description: "Gagal membuat backup", variant: "destructive" })
    } finally {
      setIsExporting(false)
    }
  }

  const handleRestore = () => {
    const input = document.createElement("input")
    input.type = "file"
    input.accept = ".json"
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (!file) return

      const reader = new FileReader()
      reader.onload = (event) => {
        try {
          const data = JSON.parse(event.target?.result as string)
          if (data.criteria) localStorage.setItem("criteria", data.criteria)
          if (data.majors) localStorage.setItem("majors", data.majors)
          if (data.assessmentHistory) localStorage.setItem("assessmentHistory", data.assessmentHistory)

          toast({
            title: "Berhasil",
            description: "Database berhasil dipulihkan. Refresh halaman untuk melihat perubahan.",
          })
        } catch (error) {
          toast({ title: "Error", description: "File backup tidak valid", variant: "destructive" })
        }
      }
      reader.readAsText(file)
    }
    input.click()
  }

  const handleClearData = () => {
    localStorage.removeItem("assessmentHistory")
    toast({ title: "Berhasil", description: "Data pengguna berhasil dihapus" })
  }

  const handleResetAll = () => {
    localStorage.clear()
    toast({ title: "Berhasil", description: "Semua data berhasil direset. Refresh halaman untuk melihat perubahan." })
  }

  return (
    <AdminGuard>
      <AdminLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Pengaturan</h1>
            <p className="text-muted-foreground">Kelola backup dan pengaturan sistem</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5" />
                  Backup & Restore
                </CardTitle>
                <CardDescription>Export dan import data sistem</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button onClick={handleBackup} disabled={isExporting} className="w-full">
                  <Download className="mr-2 h-4 w-4" />
                  {isExporting ? "Mengexport..." : "Backup Database"}
                </Button>
                <Button onClick={handleRestore} variant="outline" className="w-full bg-transparent">
                  <Upload className="mr-2 h-4 w-4" />
                  Restore Database
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trash2 className="h-5 w-5" />
                  Hapus Data
                </CardTitle>
                <CardDescription>Bersihkan data sistem</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="outline" className="w-full bg-transparent">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Hapus Data Pengguna
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Apakah Anda yakin?</AlertDialogTitle>
                      <AlertDialogDescription>
                        Tindakan ini akan menghapus semua data hasil tes pengguna. Data tidak dapat dipulihkan.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Batal</AlertDialogCancel>
                      <AlertDialogAction onClick={handleClearData}>Hapus</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" className="w-full">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Reset Semua Data
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Peringatan!</AlertDialogTitle>
                      <AlertDialogDescription>
                        Tindakan ini akan menghapus SEMUA data termasuk kriteria, jurusan, dan hasil tes. Data tidak
                        dapat dipulihkan. Pastikan Anda sudah membuat backup.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Batal</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={handleResetAll}
                        className="bg-destructive text-destructive-foreground"
                      >
                        Reset Semua
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Informasi Sistem</CardTitle>
              <CardDescription>Detail tentang sistem pakar</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Versi Sistem</span>
                <span className="font-medium">1.0.0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Metode</span>
                <span className="font-medium">SAW (Simple Additive Weighting)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Kriteria</span>
                <span className="font-medium">5 Kriteria</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Jurusan</span>
                <span className="font-medium">15 Jurusan</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </AdminLayout>
    </AdminGuard>
  )
}
