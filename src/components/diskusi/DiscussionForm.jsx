import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Save, X, MessageSquare, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

const STATUS_OPTIONS = ["Aktif", "Tidak Aktif"];

// Generate unique ID Diskusi
const generateDiskusiId = () => {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 1000);
  return `DSK-${timestamp}-${random}`;
};

export default function DiscussionForm({ diskusi, guruList, isLoadingGuru, onSubmit, onCancel, isLoading }) {
  const [formData, setFormData] = useState(
    diskusi || {
      id_diskusi: "",
      judul: "",
      deskripsi: "",
      nik_nip: "",
      nama_guru: "",
      status: "Aktif",
    }
  );
  const [errorMessage, setErrorMessage] = useState("");
  const [validating, setValidating] = useState(false);

  // Generate ID Diskusi automatically when creating new diskusi
  useEffect(() => {
    if (!diskusi && !formData.id_diskusi) {
      setFormData((prev) => ({ ...prev, id_diskusi: generateDiskusiId() }));
    }
  }, [diskusi]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleGuruChange = (nikNip) => {
    const selectedGuru = guruList.find(g => g.nik_nip === nikNip);
    if (selectedGuru) {
      setFormData((prev) => ({
        ...prev,
        nik_nip: selectedGuru.nik_nip,
        nama_guru: selectedGuru.nama,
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
            <MessageSquare className="w-6 h-6" />
            {diskusi ? "Edit Diskusi" : "Tambah Diskusi Baru"}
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
                <Label htmlFor="guru" className="text-gray-700 font-semibold text-base">
                  Guru <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.nik_nip}
                  onValueChange={handleGuruChange}
                  required
                  disabled={isLoadingGuru}
                >
                  <SelectTrigger className="bg-white border-2 border-sky-200 focus:border-sky-500 h-12 text-base">
                    <SelectValue placeholder={isLoadingGuru ? "Memuat data guru..." : "Pilih guru"} />
                  </SelectTrigger>
                  <SelectContent>
                    {guruList.map((guru) => (
                      <SelectItem key={guru.nik_nip} value={guru.nik_nip}>
                        {guru.nama} ({guru.nik_nip})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="status" className="text-gray-700 font-semibold text-base">
                  Status <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.status}
                  onValueChange={(value) => handleChange("status", value)}
                  required
                >
                  <SelectTrigger className="bg-white border-2 border-sky-200 focus:border-sky-500 h-12 text-base">
                    <SelectValue placeholder="Pilih status" />
                  </SelectTrigger>
                  <SelectContent>
                    {STATUS_OPTIONS.map((status) => (
                      <SelectItem key={status} value={status}>
                        {status}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="judul" className="text-gray-700 font-semibold text-base">
                  Judul Diskusi <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="judul"
                  value={formData.judul}
                  onChange={(e) => handleChange("judul", e.target.value)}
                  placeholder="Masukkan judul diskusi"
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
                  placeholder="Tuliskan deskripsi diskusi..."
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
                disabled={isLoading || validating}
                className="px-6 py-3 h-12 text-base font-semibold bg-gradient-to-r from-sky-400 to-gray-400 hover:from-sky-500 hover:to-gray-500 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                <Save className="w-5 h-5 mr-2" />
                {validating ? "Memvalidasi..." : isLoading ? "Menyimpan..." : diskusi ? "Update Diskusi" : "Simpan Diskusi"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}