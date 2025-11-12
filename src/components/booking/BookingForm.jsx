import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { Save, X, Calendar as CalendarIcon, BookOpen, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

const KATEGORI_PERMASALAHAN = [
  "Akademik",
  "Keluarga",
  "Percintaan",
  "Pribadi",
  "Perundungan",
  "Lainnya"
];

const STATUS_MASALAH = [
  "On Progres",
  "Selesai",
  "Pending",
  "Batal"
];

export default function BookingForm({ booking, jadwalList, isLoadingJadwal, siswaList, isLoadingSiswa, onSubmit, onCancel, isLoading }) {
  const [formData, setFormData] = useState(
    booking || {
      id_jadwal_konseling: "",
      hari_konseling: "",
      jam_konseling: "",
      no_ruang: "",
      nama_guru: "",
      nis: "",
      nama_siswa: "",
      tgl_konseling: "",
      kategori_permasalahan: "",
      deskripsi_masalah: "",
      solusi: "",
      status_masalah: "On Progres",
    }
  );

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleJadwalChange = (jadwalId) => {
    const selectedJadwal = jadwalList.find((j) => j.id === jadwalId);
    if (selectedJadwal) {
      setFormData((prev) => ({
        ...prev,
        id_jadwal_konseling: jadwalId,
        hari_konseling: selectedJadwal.hari_konseling,
        jam_konseling: selectedJadwal.jam_konseling,
        no_ruang: selectedJadwal.no_ruang,
        nama_guru: selectedJadwal.nama_guru,
      }));
    }
  };

  const handleSiswaChange = (siswaId) => {
    const selectedSiswa = siswaList.find((s) => s.id === siswaId);
    if (selectedSiswa) {
      setFormData((prev) => ({
        ...prev,
        nis: selectedSiswa.nis,
        nama_siswa: selectedSiswa.nama,
      }));
    }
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
      <Card className="border-2 border-sky-300 shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-sky-200 via-gray-200 to-slate-200 p-6 border-b-2 border-sky-300">
          <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <BookOpen className="w-6 h-6" />
            {booking ? "Edit Booking Konseling" : "Booking Konseling Baru"}
          </h3>
        </div>
        <CardContent className="p-6 md:p-8 bg-gradient-to-br from-white to-sky-50/30">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Pilih Jadwal Konseling */}
            <div className="space-y-2">
              <Label htmlFor="jadwal" className="text-gray-700 font-semibold text-base">
                Pilih Jadwal Konseling <span className="text-red-500">*</span>
              </Label>
              <Select
                value={formData.id_jadwal_konseling}
                onValueChange={handleJadwalChange}
                disabled={isLoadingJadwal || booking}
                required
              >
                <SelectTrigger className="bg-white border-2 border-sky-200 focus:border-sky-500 h-12 text-base">
                  <SelectValue placeholder={isLoadingJadwal ? "Memuat jadwal..." : "Pilih jadwal konseling"} />
                </SelectTrigger>
                <SelectContent>
                  {jadwalList.map((jadwal) => (
                    <SelectItem key={jadwal.id} value={jadwal.id}>
                      {jadwal.hari_konseling} - {jadwal.jam_konseling} - {jadwal.no_ruang} ({jadwal.nama_guru})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {booking && (
                <p className="text-sm text-gray-500 italic">
                  Jadwal tidak dapat diubah saat edit booking
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Pilih Siswa */}
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="siswa" className="text-gray-700 font-semibold text-base">
                  Pilih Siswa <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.nis}
                  onValueChange={handleSiswaChange}
                  disabled={isLoadingSiswa || booking}
                  required
                >
                  <SelectTrigger className="bg-white border-2 border-sky-200 focus:border-sky-500 h-12 text-base">
                    <SelectValue placeholder={isLoadingSiswa ? "Memuat data siswa..." : "Pilih siswa"} />
                  </SelectTrigger>
                  <SelectContent>
                    {siswaList.map((siswa) => (
                      <SelectItem key={siswa.id} value={siswa.nis}>
                        {siswa.nis} - {siswa.nama} ({siswa.kelas})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {booking && (
                  <p className="text-sm text-gray-500 italic">
                    Siswa tidak dapat diubah saat edit booking
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="tgl_konseling" className="text-gray-700 font-semibold text-base">
                  Tanggal Konseling <span className="text-red-500">*</span>
                </Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left font-normal bg-white border-2 border-sky-200 focus:border-sky-500 h-12 text-base"
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.tgl_konseling ? format(new Date(formData.tgl_konseling), 'dd MMMM yyyy') : 'Pilih tanggal'}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={formData.tgl_konseling ? new Date(formData.tgl_konseling) : undefined}
                      onSelect={(date) => handleChange("tgl_konseling", date)}
                      disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <Label htmlFor="kategori" className="text-gray-700 font-semibold text-base">
                  Kategori Permasalahan <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.kategori_permasalahan}
                  onValueChange={(value) => handleChange("kategori_permasalahan", value)}
                  required
                >
                  <SelectTrigger className="bg-white border-2 border-sky-200 focus:border-sky-500 h-12 text-base">
                    <SelectValue placeholder="Pilih kategori" />
                  </SelectTrigger>
                  <SelectContent>
                    {KATEGORI_PERMASALAHAN.map((kategori) => (
                      <SelectItem key={kategori} value={kategori}>
                        {kategori}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="deskripsi" className="text-gray-700 font-semibold text-base">
                  Deskripsi Masalah <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="deskripsi"
                  value={formData.deskripsi_masalah}
                  onChange={(e) => handleChange("deskripsi_masalah", e.target.value)}
                  placeholder="Jelaskan masalah yang ingin dikonsultasikan..."
                  required
                  className="bg-white border-2 border-sky-200 focus:border-sky-500 h-32 text-base"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="solusi" className="text-gray-700 font-semibold text-base">
                  Solusi
                </Label>
                <Textarea
                  id="solusi"
                  value={formData.solusi}
                  onChange={(e) => handleChange("solusi", e.target.value)}
                  placeholder="Solusi akan diisi oleh guru BK..."
                  className="bg-white border-2 border-sky-200 focus:border-sky-500 h-32 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="status" className="text-gray-700 font-semibold text-base">
                  Status Masalah <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.status_masalah}
                  onValueChange={(value) => handleChange("status_masalah", value)}
                  required
                >
                  <SelectTrigger className="bg-white border-2 border-sky-200 focus:border-sky-500 h-12 text-base">
                    <SelectValue placeholder="Pilih status" />
                  </SelectTrigger>
                  <SelectContent>
                    {STATUS_MASALAH.map((status) => (
                      <SelectItem key={status} value={status}>
                        {status}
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
                disabled={isLoading}
                className="px-6 py-3 h-12 text-base font-semibold border-2 border-gray-300 hover:bg-gray-100"
              >
                <X className="w-5 h-5 mr-2" />
                Batal
              </Button>
              <Button
                type="submit"
                disabled={isLoading || isLoadingJadwal || isLoadingSiswa}
                className="px-6 py-3 h-12 text-base font-semibold bg-gradient-to-r from-sky-400 to-gray-400 hover:from-sky-500 hover:to-gray-500 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                <Save className="w-5 h-5 mr-2" />
                {isLoading ? "Menyimpan..." : booking ? "Update Booking" : "Simpan Booking"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}