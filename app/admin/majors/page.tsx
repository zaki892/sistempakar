"use client"

import { AdminGuard } from "@/components/admin-guard"
import { AdminLayout } from "@/components/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Plus, Edit, Trash2, Save } from "lucide-react"
import { useState, useEffect } from "react"
import { useToast } from "@/hooks/use-toast"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { majors as defaultMajors } from "@/lib/majors-data"
import type { Major } from "@/lib/majors-data"

export default function MajorsManagementPage() {
  const [majors, setMajors] = useState<Major[]>([])
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState<Partial<Major>>({
    name: "",
    description: "",
    careers: [],
    skills: [],
    scores: { technology: 0, logic: 0, creativity: 0, communication: 0, business: 0 },
  })
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    const savedMajors = localStorage.getItem("majors")
    if (savedMajors) {
      setMajors(JSON.parse(savedMajors))
    } else {
      setMajors(defaultMajors)
      localStorage.setItem("majors", JSON.stringify(defaultMajors))
    }
  }, [])

  const handleSave = () => {
    if (!formData.name || !formData.description) {
      toast({
        title: "Error",
        description: "Nama dan deskripsi jurusan harus diisi",
        variant: "destructive",
      })
      return
    }

    if (editingId) {
      const updated = majors.map((m) => (m.id === editingId ? ({ ...m, ...formData } as Major) : m))
      setMajors(updated)
      localStorage.setItem("majors", JSON.stringify(updated))
      toast({ title: "Berhasil", description: "Jurusan berhasil diperbarui" })
    } else {
      const newMajor: Major = {
        id: Date.now().toString(),
        name: formData.name!,
        description: formData.description!,
        careers: formData.careers || [],
        skills: formData.skills || [],
        scores: formData.scores || { technology: 0, logic: 0, creativity: 0, communication: 0, business: 0 },
      }
      const updated = [...majors, newMajor]
      setMajors(updated)
      localStorage.setItem("majors", JSON.stringify(updated))
      toast({ title: "Berhasil", description: "Jurusan berhasil ditambahkan" })
    }

    setFormData({
      name: "",
      description: "",
      careers: [],
      skills: [],
      scores: { technology: 0, logic: 0, creativity: 0, communication: 0, business: 0 },
    })
    setEditingId(null)
    setIsDialogOpen(false)
  }

  const handleEdit = (m: Major) => {
    setFormData(m)
    setEditingId(m.id)
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    const updated = majors.filter((m) => m.id !== id)
    setMajors(updated)
    localStorage.setItem("majors", JSON.stringify(updated))
    toast({ title: "Berhasil", description: "Jurusan berhasil dihapus" })
  }

  return (
    <AdminGuard>
      <AdminLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Kelola Jurusan</h1>
              <p className="text-muted-foreground">Atur data jurusan dan nilai kriteria</p>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  onClick={() => {
                    setFormData({
                      name: "",
                      description: "",
                      careers: [],
                      skills: [],
                      scores: { technology: 0, logic: 0, creativity: 0, communication: 0, business: 0 },
                    })
                    setEditingId(null)
                  }}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Tambah Jurusan
                </Button>
              </DialogTrigger>
              <DialogContent className="max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>{editingId ? "Edit Jurusan" : "Tambah Jurusan Baru"}</DialogTitle>
                  <DialogDescription>Masukkan informasi lengkap tentang jurusan</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nama Jurusan</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Teknik Informatika"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Deskripsi</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Deskripsi singkat tentang jurusan"
                      rows={3}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Nilai Kriteria (0-100)</Label>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <Label htmlFor="technology" className="text-xs">
                          Teknologi
                        </Label>
                        <Input
                          id="technology"
                          type="number"
                          min="0"
                          max="100"
                          value={formData.scores?.technology}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              scores: { ...formData.scores!, technology: Number.parseInt(e.target.value) },
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="logic" className="text-xs">
                          Logika
                        </Label>
                        <Input
                          id="logic"
                          type="number"
                          min="0"
                          max="100"
                          value={formData.scores?.logic}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              scores: { ...formData.scores!, logic: Number.parseInt(e.target.value) },
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="creativity" className="text-xs">
                          Kreativitas
                        </Label>
                        <Input
                          id="creativity"
                          type="number"
                          min="0"
                          max="100"
                          value={formData.scores?.creativity}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              scores: { ...formData.scores!, creativity: Number.parseInt(e.target.value) },
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="communication" className="text-xs">
                          Komunikasi
                        </Label>
                        <Input
                          id="communication"
                          type="number"
                          min="0"
                          max="100"
                          value={formData.scores?.communication}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              scores: { ...formData.scores!, communication: Number.parseInt(e.target.value) },
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="business" className="text-xs">
                          Bisnis
                        </Label>
                        <Input
                          id="business"
                          type="number"
                          min="0"
                          max="100"
                          value={formData.scores?.business}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              scores: { ...formData.scores!, business: Number.parseInt(e.target.value) },
                            })
                          }
                        />
                      </div>
                    </div>
                  </div>
                  <Button onClick={handleSave} className="w-full">
                    <Save className="mr-2 h-4 w-4" />
                    Simpan
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Daftar Jurusan</CardTitle>
              <CardDescription>Total: {majors.length} jurusan</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {majors.map((m) => (
                  <div key={m.id} className="flex items-start justify-between rounded-lg border p-4">
                    <div className="flex-1">
                      <h3 className="font-semibold">{m.name}</h3>
                      <p className="text-sm text-muted-foreground">{m.description}</p>
                      <div className="mt-2 flex flex-wrap gap-2 text-xs">
                        <span className="rounded bg-muted px-2 py-1">Tech: {m.scores.technology}</span>
                        <span className="rounded bg-muted px-2 py-1">Logic: {m.scores.logic}</span>
                        <span className="rounded bg-muted px-2 py-1">Creative: {m.scores.creativity}</span>
                        <span className="rounded bg-muted px-2 py-1">Comm: {m.scores.communication}</span>
                        <span className="rounded bg-muted px-2 py-1">Business: {m.scores.business}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleEdit(m)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleDelete(m.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </AdminLayout>
    </AdminGuard>
  )
}
