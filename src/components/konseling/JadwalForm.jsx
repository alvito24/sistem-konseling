import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Save, X, CalendarDays, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

const HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const SESI_KONSELING = [
  "Sesi 1 : 08.00-09.00",
  "Sesi 2 : 09.00-10.00",
  "Sesi 3 : 10.00-11.00",
  "Sesi 4 : 11.00-12.00",
  "Sesi 5 : 13.00-14.00",
  "Sesi 6 : 14.00-15.00"
];
const RUANG_BK = ["Ruang BK-101", "Ruang BK-102", "Ruang BK-103"];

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
  const [errorMessage, setErrorMessage] = useState("");
  const [validating, setValidating] = useState(false);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user changes schedule-related fields
    if (["hari_konseling", "jam_konseling", "no_ruang"].includes(field)) {
      setErrorMessage("");
    }
  };

  const handleGuruChange = (guruId) => {
    const selectedGuru = guruList.find((g) => g.id === guruId);
    setFormData((prev) => ({
      ...prev,
      id_guru: guruId,
      nama_guru: selectedGuru ? selectedGuru.nama : "",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setValidating(true);

    try {
      // Check for schedule conflicts: same day, same session, same room
      const existingJadwal = await base44.entities.JadwalKonseling.filter({
        hari_konseling: formData.hari_konseling,
        jam_konseling: formData.jam_konseling,
        no_ruang: formData.no_ruang
      });

      // If editing, exclude current jadwal from conflict check
      const hasConflict = jadwal
        ? existingJadwal.some(j => j.id !== jadwal.id)
        : existingJadwal.length > 0;

      if (hasConflict) {
        const conflictJadwal = existingJadwal.find(j => !jadwal || j.id !== jadwal.id);
        setErrorMessage(
          `Jadwal bentrok! ${formData.no_ruang} pada hari ${formData.hari_konseling} ${formData.jam_konseling} sudah digunakan oleh ${conflictJadwal.nama_guru}. Silakan pilih hari, sesi, atau ruang yang berbeda.`
        );
        setValidating(false);
        return;
      }

      setValidating(false);
      onSubmit(formData);
    } catch (error) {
      setValidating(false);
      setErrorMessage("Terjadi kesalahan saat validasi jadwal. Silakan coba lagi.");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="mb-8"
    >
      <Card className="border-2 border-sky-300 shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-sky-200 via-gray-200 to-slate-200 p-6 border-b-2 border-sky-300">
          <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <CalendarDays className="w-6 h-6" />
            {jadwal ? "Edit Jadwal Konseling" : "Tambah Jadwal Konseling Baru"}
          </h3>
        </div>
        <CardContent className="p-6 md:p-8 bg-gradient-to-br from-white to-sky-50/30">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Error Message */}
            {errorMessage && (
              <Alert variant="destructive" className="bg-red-50 border-2 border-red-300">
                <AlertCircle className="h-5 w-5" />
                <AlertDescription className="font-semibold">
                  {errorMessage}
                </AlertDescription>
              </Alert>
            )}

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
                  <SelectTrigger className="bg-white border-2 border-sky-200 focus:border-sky-500 h-12 text-base">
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
                  <SelectTrigger className={`bg-white border-2 focus:border-sky-500 h-12 text-base ${
                    errorMessage ? "border-red-300" : "border-sky-200"
                  }`}>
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
                <Select
                  value={formData.jam_konseling}
                  onValueChange={(value) => handleChange("jam_konseling", value)}
                  required
                >
                  <SelectTrigger className={`bg-white border-2 focus:border-sky-500 h-12 text-base ${
                    errorMessage ? "border-red-300" : "border-sky-200"
                  }`}>
                    <SelectValue placeholder="Pilih sesi konseling" />
                  </SelectTrigger>
                  <SelectContent>
                    {SESI_KONSELING.map((sesi) => (
                      <SelectItem key={sesi} value={sesi}>
                        {sesi}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="ruang" className="text-gray-700 font-semibold text-base">
                  No. Ruang <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.no_ruang}
                  onValueChange={(value) => handleChange("no_ruang", value)}
                  required
                >
                  <SelectTrigger className={`bg-white border-2 focus:border-sky-500 h-12 text-base ${
                    errorMessage ? "border-red-300" : "border-sky-200"
                  }`}>
                    <SelectValue placeholder="Pilih ruang konseling" />
                  </SelectTrigger>
                  <SelectContent>
                    {RUANG_BK.map((ruang) => (
                      <SelectItem key={ruang} value={ruang}>
                        {ruang}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex justify-end gap-4 pt-6 border-t-2 border-sky-200">
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
                disabled={isLoading || validating}
                className="px-6 py-3 h-12 text-base font-semibold border-2 border-gray-300 hover:bg-gray-100"
              >
                <X className="w-5 h-5 mr-2" />
                Batal
              </Button>
              <Button
                type="submit"
                disabled={isLoading || isLoadingGuru || validating}
                className="px-6 py-3 h-12 text-base font-semibold bg-gradient-to-r from-sky-400 to-gray-400 hover:from-sky-500 hover:to-gray-500 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                <Save className="w-5 h-5 mr-2" />
                {validating ? "Memvalidasi..." : isLoading ? "Menyimpan..." : jadwal ? "Update Jadwal" : "Simpan Jadwal"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}