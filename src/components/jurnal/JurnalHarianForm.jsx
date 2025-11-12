import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Save, X, BookText, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

const JENIS_JURNAL = ["Private", "Public"];

export default function JurnalHarianForm({ jurnal, siswaList, isLoadingSiswa, onSubmit, onCancel, isLoading }) {
  const [formData, setFormData] = useState(
    jurnal || {
      no_jurnal: "",
      nis: "",
      nama_siswa: "",
      deskripsi: "",
      jenis: "",
    }
  );
  const [errorMessage, setErrorMessage] = useState("");
  const [validating, setValidating] = useState(false);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field === "no_jurnal") {
      setErrorMessage("");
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setValidating(true);

    try {
      // Check if No Jurnal already exists
      const existingJurnal = await base44.entities.JurnalHarian.filter({ no_jurnal: formData.no_jurnal });
      
      // If editing, exclude current jurnal from duplicate check
      const isDuplicate = jurnal 
        ? existingJurnal.some(j => j.id !== jurnal.id)
        : existingJurnal.length > 0;

      if (isDuplicate) {
        setErrorMessage(`No Jurnal "${formData.no_jurnal}" sudah terdaftar. Silakan gunakan nomor yang berbeda.`);
        setValidating(false);
        return;
      }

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
                <Label htmlFor="no_jurnal" className="text-gray-700 font-semibold text-base">
                  No Jurnal <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="no_jurnal"
                  value={formData.no_jurnal}
                  onChange={(e) => handleChange("no_jurnal", e.target.value)}
                  placeholder="Masukkan nomor jurnal"
                  required
                  className={`bg-white border-2 focus:border-sky-500 h-12 text-base ${
                    errorMessage ? "border-red-300 focus:border-red-500" : "border-sky-200"
                  }`}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="jenis" className="text-gray-700 font-semibold text-base">
                  Jenis <span className="text-red-500">*</span>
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
                    {JENIS_JURNAL.map((jenis) => (
                      <SelectItem key={jenis} value={jenis}>
                        {jenis}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="siswa" className="text-gray-700 font-semibold text-base">
                  Pilih Siswa <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.nis}
                  onValueChange={handleSiswaChange}
                  disabled={isLoadingSiswa || jurnal}
                  required
                >
                  <SelectTrigger className="bg-white border-2 border-sky-200 focus:border-sky-500 h-12 text-base">
                    <SelectValue placeholder={isLoadingSiswa ? "Memuat data siswa..." : "Pilih siswa"} />
                  </SelectTrigger>
                  <SelectContent>
                    {siswaList.map((siswa) => (
                      <SelectItem key={siswa.id} value={siswa.nis}>
                        {siswa.nis} - {siswa.nama} ({siswa.jurusan})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {jurnal && (
                  <p className="text-sm text-gray-500 italic">
                    Siswa tidak dapat diubah saat edit jurnal
                  </p>
                )}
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
                disabled={isLoading || isLoadingSiswa || validating}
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