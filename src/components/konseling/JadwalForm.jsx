import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Save, X } from "lucide-react";

const HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

export default function JadwalForm({ jadwal, guruList, isLoadingGuru, onSubmit, onCancel, isLoading }) {
  const [formData, setFormData] = useState(
    jadwal || {
      id_guru: "",
      nama_guru: "",
      hari_konseling: "",
      jam_konseling: "",
      no_ruang: "",
    }
  );

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleGuruChange = (guruId) => {
    const selectedGuru = guruList.find((g) => g.id === guruId);
    setFormData((prev) => ({
      ...prev,
      id_guru: guruId,
      nama_guru: selectedGuru ? selectedGuru.nama : "",
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="mb-6"
    >
      <Card className="border-2 border-purple-200 bg-purple-50/50">
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="guru" className="text-gray-700 font-medium">
                  Pilih Guru <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.id_guru}
                  onValueChange={handleGuruChange}
                  disabled={isLoadingGuru}
                  required
                >
                  <SelectTrigger className="bg-white">
                    <SelectValue placeholder={isLoadingGuru ? "Memuat data guru..." : "Pilih guru"} />
                  </SelectTrigger>
                  <SelectContent>
                    {guruList.map((guru) => (
                      <SelectItem key={guru.id} value={guru.id}>
                        {guru.nama} - {guru.jabatan}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="hari" className="text-gray-700 font-medium">
                  Hari Konseling <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.hari_konseling}
                  onValueChange={(value) => handleChange("hari_konseling", value)}
                  required
                >
                  <SelectTrigger className="bg-white">
                    <SelectValue placeholder="Pilih hari" />
                  </SelectTrigger>
                  <SelectContent>
                    {HARI.map((hari) => (
                      <SelectItem key={hari} value={hari}>
                        {hari}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="jam" className="text-gray-700 font-medium">
                  Jam Konseling/Sesi <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="jam"
                  value={formData.jam_konseling}
                  onChange={(e) => handleChange("jam_konseling", e.target.value)}
                  placeholder="Contoh: 08:00-09:00 atau Sesi 1"
                  required
                  className="bg-white"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="ruang" className="text-gray-700 font-medium">
                  No. Ruang <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="ruang"
                  value={formData.no_ruang}
                  onChange={(e) => handleChange("no_ruang", e.target.value)}
                  placeholder="Contoh: R.101 atau Ruang BK"
                  required
                  className="bg-white"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
                disabled={isLoading}
              >
                <X className="w-4 h-4 mr-2" />
                Batal
              </Button>
              <Button
                type="submit"
                disabled={isLoading || isLoadingGuru}
                className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700"
              >
                <Save className="w-4 h-4 mr-2" />
                {isLoading ? "Menyimpan..." : jadwal ? "Update" : "Simpan"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}