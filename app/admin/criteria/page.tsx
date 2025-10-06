"use client"

import { AdminGuard } from "@/components/admin-guard"
import { AdminLayout } from "@/components/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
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
import { criteriaWeights } from "@/lib/saw-algorithm"

interface Criteria {
  id: string
  name: string
  weight: number
  type: "benefit" | "cost"
}

export default function CriteriaManagementPage() {
  const [criteria, setCriteria] = useState<Criteria[]>([])
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({ name: "", weight: 0, type: "benefit" as "benefit" | "cost" })
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    const savedCriteria = localStorage.getItem("criteria")
    if (savedCriteria) {
      setCriteria(JSON.parse(savedCriteria))
    } else {
      const defaultCriteria: Criteria[] = [
        { id: "1", name: "Minat Teknologi", weight: criteriaWeights.technology, type: "benefit" },
        { id: "2", name: "Kemampuan Logika", weight: criteriaWeights.logic, type: "benefit" },
        { id: "3", name: "Kreativitas", weight: criteriaWeights.creativity, type: "benefit" },
        { id: "4", name: "Kemampuan Komunikasi", weight: criteriaWeights.communication, type: "benefit" },
        { id: "5", name: "Minat Bisnis", weight: criteriaWeights.business, type: "benefit" },
      ]
      setCriteria(defaultCriteria)
      localStorage.setItem("criteria", JSON.stringify(defaultCriteria))
    }
  }, [])

  const handleSave = () => {
    if (!formData.name || formData.weight <= 0 || formData.weight > 1) {
      toast({
        title: "Error",
        description: "Nama kriteria harus diisi dan bobot harus antara 0 dan 1",
        variant: "destructive",
      })
      return
    }

    if (editingId) {
      const updated = criteria.map((c) => (c.id === editingId ? { ...c, ...formData } : c))
      setCriteria(updated)
      localStorage.setItem("criteria", JSON.stringify(updated))
      toast({ title: "Berhasil", description: "Kriteria berhasil diperbarui" })
    } else {
      const newCriteria = { id: Date.now().toString(), ...formData }
      const updated = [...criteria, newCriteria]
      setCriteria(updated)
      localStorage.setItem("criteria", JSON.stringify(updated))
      toast({ title: "Berhasil", description: "Kriteria berhasil ditambahkan" })
    }

    setFormData({ name: "", weight: 0, type: "benefit" })
    setEditingId(null)
    setIsDialogOpen(false)
  }

  const handleEdit = (c: Criteria) => {
    setFormData({ name: c.name, weight: c.weight, type: c.type })
    setEditingId(c.id)
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    const updated = criteria.filter((c) => c.id !== id)
    setCriteria(updated)
    localStorage.setItem("criteria", JSON.stringify(updated))
    toast({ title: "Berhasil", description: "Kriteria berhasil dihapus" })
  }

  const totalWeight = criteria.reduce((sum, c) => sum + c.weight, 0)

  return (
    <AdminGuard>
      <AdminLayout>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Kelola Kriteria</h1>
              <p className="text-muted-foreground">Atur kriteria dan bobot untuk metode SAW</p>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  onClick={() => {
                    setFormData({ name: "", weight: 0, type: "benefit" })
                    setEditingId(null)
                  }}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Tambah Kriteria
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{editingId ? "Edit Kriteria" : "Tambah Kriteria Baru"}</DialogTitle>
                  <DialogDescription>
                    Masukkan nama kriteria, bobot (0-1), dan tipe kriteria (benefit/cost)
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nama Kriteria</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Misal: Minat Teknologi"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="weight">Bobot (0-1)</Label>
                    <Input
                      id="weight"
                      type="number"
                      step="0.01"
                      min="0"
                      max="1"
                      value={formData.weight}
                      onChange={(e) => setFormData({ ...formData, weight: Number.parseFloat(e.target.value) })}
                      placeholder="0.25"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="type">Tipe Kriteria</Label>
                    <select
                      id="type"
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value as "benefit" | "cost" })}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <option value="benefit">Benefit (Semakin tinggi semakin baik)</option>
                      <option value="cost">Cost (Semakin rendah semakin baik)</option>
                    </select>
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
              <CardTitle>Daftar Kriteria</CardTitle>
              <CardDescription>
                Total bobot:{" "}
                <span className={totalWeight === 1 ? "text-green-600" : "text-red-600"}>{totalWeight.toFixed(2)}</span>{" "}
                {totalWeight !== 1 && "(Harus sama dengan 1.00)"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {criteria.map((c) => (
                  <div key={c.id} className="flex items-center justify-between rounded-lg border p-4">
                    <div className="flex-1">
                      <h3 className="font-semibold">{c.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        Bobot: {c.weight.toFixed(2)} | Tipe: {c.type === "benefit" ? "Benefit" : "Cost"}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleEdit(c)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleDelete(c.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
                {criteria.length === 0 && (
                  <div className="py-8 text-center text-muted-foreground">Belum ada kriteria</div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </AdminLayout>
    </AdminGuard>
  )
}
