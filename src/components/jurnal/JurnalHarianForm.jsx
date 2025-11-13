import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Save, X, BookText, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

const JENIS_OPTIONS = ["Private", "Public"];

// Generate unique Jurnal Number
const generateJurnalNumber = () => {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 1000);
  return `JRN-${timestamp}-${random}`;
};

export default function JurnalHarianForm({ jurnal, siswaList, isLoadingSiswa, onSubmit, onCancel, isLoading }) {
  const [formData, setFormData] = useState(
    jurnal || {
      no_jurnal: "",
      nis: "",
      nama_siswa: "",
      judul_jurnal: "",
      deskripsi: "",
      jenis: "Private",
      rekomendasi_guru_bk: "",
    }
  );
  const [errorMessage, setErrorMessage] = useState("");
  const [validating, setValidating] = useState(false);

  // Generate Jurnal Number automatically when creating new jurnal
  useEffect(() => {
    if (!jurnal && !formData.no_jurnal) {
      setFormData((prev) => ({ ...prev, no_jurnal: generateJurnalNumber() }));
    }
  }, [jurnal]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSiswaChange = (nis) => {
    const selectedSiswa = siswaList.find(s => s.nis === nis);
    if (selectedSiswa) {
      setFormData((prev) => ({
        ...prev,
        nis: selectedSiswa.nis,
        nama_siswa: selectedSiswa.nama,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setValidating(true);

    try {
      setValidating(false);
      onSubmit(formData);
    } catch (error) {
      setValidating(false);
      setErrorMessage("Terjadi kesalahan saat validasi data. Silakan coba lagi.");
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
            <BookText className="w-6 h-6" />
            {jurnal ? "Edit Jurnal Harian" : "Tambah Jurnal Harian Baru"}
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
              <div className="space-y-2">
                <Label htmlFor="siswa" className="text-gray-700 font-semibold text-base">
                  Siswa <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.nis}
                  onValueChange={handleSiswaChange}
                  required
                  disabled={isLoadingSiswa}
                >
                  <SelectTrigger className="bg-white border-2 border-sky-200 focus:border-sky-500 h-12 text-base">
                    <SelectValue placeholder={isLoadingSiswa ? "Memuat data siswa..." : "Pilih siswa"} />
                  </SelectTrigger>
                  <SelectContent>
                    {siswaList.map((siswa) => (
                      <SelectItem key={siswa.nis} value={siswa.nis}>
                        {siswa.nama} ({siswa.nis})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="jenis" className="text-gray-700 font-semibold text-base">
                  Jenis Jurnal <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.jenis}
                  onValueChange={(value) => handleChange("jenis", value)}
                  required
                >
                  <SelectTrigger className="bg-white border-2 border-sky-200 focus:border-sky-500 h-12 text-base">
                    <SelectValue placeholder="Pilih jenis jurnal" />
                  </SelectTrigger>
                  <SelectContent>
                    {JENIS_OPTIONS.map((jenis) => (
                      <SelectItem key={jenis} value={jenis}>
                        {jenis}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="judul_jurnal" className="text-gray-700 font-semibold text-base">
                  Judul Jurnal <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="judul_jurnal"
                  value={formData.judul_jurnal}
                  onChange={(e) => handleChange("judul_jurnal", e.target.value)}
                  placeholder="Masukkan judul jurnal"
                  required
                  className="bg-white border-2 border-sky-200 focus:border-sky-500 h-12 text-base"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="deskripsi" className="text-gray-700 font-semibold text-base">
                  Deskripsi <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="deskripsi"
                  value={formData.deskripsi}
                  onChange={(e) => handleChange("deskripsi", e.target.value)}
                  placeholder="Tuliskan deskripsi jurnal harian..."
                  required
                  className="bg-white border-2 border-sky-200 focus:border-sky-500 h-32 text-base"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="rekomendasi_guru_bk" className="text-gray-700 font-semibold text-base">
                  Rekomendasi Guru BK
                </Label>
                <Textarea
                  id="rekomendasi_guru_bk"
                  value={formData.rekomendasi_guru_bk}
                  onChange={(e) => handleChange("rekomendasi_guru_bk", e.target.value)}
                  placeholder="Rekomendasi dari Guru BK (akan diisi oleh Guru BK)"
                  disabled
                  className="bg-gray-100 border-2 border-gray-300 h-24 text-base cursor-not-allowed"
                />
                <p className="text-sm text-gray-500 italic">
                  * Field ini hanya dapat diisi oleh Guru BK
                </p>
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
                disabled={isLoading || validating}
                className="px-6 py-3 h-12 text-base font-semibold bg-gradient-to-r from-sky-400 to-gray-400 hover:from-sky-500 hover:to-gray-500 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                <Save className="w-5 h-5 mr-2" />
                {validating ? "Memvalidasi..." : isLoading ? "Menyimpan..." : jurnal ? "Update Jurnal" : "Simpan Jurnal"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}