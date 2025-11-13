import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Save, X, FileCheck, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function ReviewJurnalForm({ jurnal, onSubmit, onCancel, isLoading }) {
  const [formData, setFormData] = useState({
    ...jurnal,
    rekomendasi_guru_bk: jurnal.rekomendasi_guru_bk || "",
  });
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.rekomendasi_guru_bk.trim()) {
      setErrorMessage("Harap isi rekomendasi untuk siswa.");
      return;
    }

    onSubmit(formData);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="mb-8"
    >
      <Card className="border-2 border-emerald-300 shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-emerald-200 via-teal-200 to-green-200 p-6 border-b-2 border-emerald-300">
          <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <FileCheck className="w-6 h-6" />
            Review Jurnal Harian - {jurnal.nama_siswa}
          </h3>
          <p className="text-gray-700 text-sm mt-1">Berikan rekomendasi untuk jurnal ini</p>
        </div>
        <CardContent className="p-6 md:p-8 bg-gradient-to-br from-white to-emerald-50/30">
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
              {/* Read-only fields */}
              <div className="space-y-2">
                <Label className="text-gray-700 font-semibold text-base">
                  NIS Siswa
                </Label>
                <Input
                  value={formData.nis}
                  disabled
                  className="bg-gray-100 border-2 border-gray-300 h-12 text-base cursor-not-allowed"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-gray-700 font-semibold text-base">
                  Nama Siswa
                </Label>
                <Input
                  value={formData.nama_siswa}
                  disabled
                  className="bg-gray-100 border-2 border-gray-300 h-12 text-base cursor-not-allowed"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-gray-700 font-semibold text-base">
                  No. Jurnal
                </Label>
                <Input
                  value={formData.no_jurnal}
                  disabled
                  className="bg-gray-100 border-2 border-gray-300 h-12 text-base cursor-not-allowed"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-gray-700 font-semibold text-base">
                  Jenis Jurnal
                </Label>
                <Input
                  value={formData.jenis}
                  disabled
                  className="bg-gray-100 border-2 border-gray-300 h-12 text-base cursor-not-allowed"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label className="text-gray-700 font-semibold text-base">
                  Judul Jurnal
                </Label>
                <Input
                  value={formData.judul_jurnal}
                  disabled
                  className="bg-gray-100 border-2 border-gray-300 h-12 text-base cursor-not-allowed"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label className="text-gray-700 font-semibold text-base">
                  Deskripsi Jurnal
                </Label>
                <Textarea
                  value={formData.deskripsi}
                  disabled
                  className="bg-gray-100 border-2 border-gray-300 h-32 text-base cursor-not-allowed"
                />
              </div>

              {/* Editable field - Rekomendasi */}
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="rekomendasi_guru_bk" className="text-gray-700 font-semibold text-base">
                  Rekomendasi Guru BK <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="rekomendasi_guru_bk"
                  value={formData.rekomendasi_guru_bk}
                  onChange={(e) => handleChange("rekomendasi_guru_bk", e.target.value)}
                  placeholder="Tuliskan rekomendasi Anda untuk siswa..."
                  required
                  className="bg-white border-2 border-emerald-300 focus:border-emerald-500 h-40 text-base"
                />
                <p className="text-sm text-emerald-600 italic">
                  * Berikan rekomendasi yang membangun dan mendukung siswa
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-4 pt-6 border-t-2 border-emerald-200">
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
                disabled={isLoading}
                className="px-6 py-3 h-12 text-base font-semibold bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-500 hover:to-teal-500 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                <Save className="w-5 h-5 mr-2" />
                {isLoading ? "Menyimpan..." : "Simpan Review"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}