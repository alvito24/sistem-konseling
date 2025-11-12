import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Save, X, CalendarDays } from "lucide-react";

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
      className="mb-8"
    >
      <Card className="border-2 border-blue-300 shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-blue-100 to-indigo-100 p-6 border-b-2 border-blue-300">
          <h3 className="text-xl font-bold text-blue-900 flex items-center gap-2">
            <CalendarDays className="w-6 h-6" />
            {jadwal ? "Edit Jadwal Konseling" : "Tambah Jadwal Konseling Baru"}
          </h3>
        </div>
        <CardContent className="p-6 md:p-8 bg-gradient-to-br from-white to-blue-50/30">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="guru" className="text-gray-700 font-semibold text-base">
                  Pilih Guru <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.id_guru}
                  onValueChange={handleGuruChange}
                  disabled={isLoadingGuru}
                  required
                >
                  <SelectTrigger className="bg-white border-2 border-blue-200 focus:border-blue-500 h-12 text-base">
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
                <Label htmlFor="hari" className="text-gray-700 font-semibold text-base">
                  Hari Konseling <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.hari_konseling}
                  onValueChange={(value) => handleChange("hari_konseling", value)}
                  required
                >
                  <SelectTrigger className="bg-white border-2 border-blue-200 focus:border-blue-500 h-12 text-base">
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
                <Label htmlFor="jam" className="text-gray-700 font-semibold text-base">
                  Jam Konseling/Sesi <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="jam"
                  value={formData.jam_konseling}
                  onChange={(e) => handleChange("jam_konseling", e.target.value)}
                  placeholder="Contoh: 08:00-09:00 atau Sesi 1"
                  required
                  className="bg-white border-2 border-blue-200 focus:border-blue-500 h-12 text-base"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="ruang" className="text-gray-700 font-semibold text-base">
                  No. Ruang <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="ruang"
                  value={formData.no_ruang}
                  onChange={(e) => handleChange("no_ruang", e.target.value)}
                  placeholder="Contoh: R.101 atau Ruang BK"
                  required
                  className="bg-white border-2 border-blue-200 focus:border-blue-500 h-12 text-base"
                />
              </div>
            </div>

            <div className="flex justify-end gap-4 pt-6 border-t-2 border-blue-200">
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
                disabled={isLoading}
                className="px-6 py-3 h-12 text-base font-semibold border-2 border-gray-300 hover:bg-gray-100"
              >
                <X className="w-5 h-5 mr-2" />
                Batal
              </Button>
              <Button
                type="submit"
                disabled={isLoading || isLoadingGuru}
                className="px-6 py-3 h-12 text-base font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                <Save className="w-5 h-5 mr-2" />
                {isLoading ? "Menyimpan..." : jadwal ? "Update Jadwal" : "Simpan Jadwal"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}