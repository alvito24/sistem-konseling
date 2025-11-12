import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Save, X, Upload, Image, Camera, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function GuruForm({ guru, onSubmit, onCancel, isLoading }) {
  const [formData, setFormData] = useState(
    guru || {
      nik_nip: "",
      nama: "",
      no_telp: "",
      jabatan: "",
      foto_url: "",
    }
  );
  const [uploading, setUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(guru?.foto_url || "");
  const [errorMessage, setErrorMessage] = useState("");
  const [validating, setValidating] = useState(false);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field === "nik_nip") {
      setErrorMessage(""); // Clear error when user changes NIK/NIP
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Harap pilih file gambar (PNG, JPG, atau JPEG)');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('Ukuran file maksimal 5MB');
      return;
    }

    setUploading(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      setFormData((prev) => ({ ...prev, foto_url: file_url }));
      setPreviewUrl(file_url);
    } catch (error) {
      alert('Gagal mengupload foto. Silakan coba lagi.');
    }
    setUploading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setValidating(true);

    try {
      // Check if NIK/NIP already exists
      const existingGuru = await base44.entities.Guru.filter({ nik_nip: formData.nik_nip });
      
      // If editing, exclude current guru from duplicate check
      const isDuplicate = guru 
        ? existingGuru.some(g => g.id !== guru.id)
        : existingGuru.length > 0;

      if (isDuplicate) {
        setErrorMessage(`NIK/NIP "${formData.nik_nip}" sudah terdaftar. Silakan gunakan NIK/NIP yang berbeda.`);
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
            <Camera className="w-6 h-6" />
            {guru ? "Edit Data Guru" : "Tambah Data Guru Baru"}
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

            {/* Foto Upload Section */}
            <div className="flex flex-col items-center gap-4 pb-6 border-b-2 border-sky-200">
              <div className="relative group">
                {previewUrl ? (
                  <div className="w-36 h-36 rounded-full overflow-hidden border-4 border-sky-400 shadow-2xl ring-4 ring-sky-200 group-hover:scale-105 transition-transform duration-300">
                    <img 
                      src={previewUrl} 
                      alt="Preview" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-36 h-36 rounded-full bg-gradient-to-br from-sky-100 to-gray-200 flex items-center justify-center border-4 border-sky-400 shadow-xl group-hover:scale-105 transition-transform duration-300">
                    <Image className="w-16 h-16 text-sky-500" />
                  </div>
                )}
                <div className="absolute bottom-2 right-2 w-10 h-10 bg-sky-500 rounded-full flex items-center justify-center shadow-lg ring-4 ring-white">
                  <Camera className="w-5 h-5 text-white" />
                </div>
              </div>
              
              <div className="text-center">
                <Label 
                  htmlFor="foto" 
                  className="cursor-pointer inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-sky-400 to-gray-400 text-white font-semibold rounded-xl hover:from-sky-500 hover:to-gray-500 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  <Upload className="w-5 h-5" />
                  {uploading ? "Mengupload..." : previewUrl ? "Ganti Foto" : "Upload Foto"}
                </Label>
                <Input
                  id="foto"
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  disabled={uploading}
                  className="hidden"
                />
                <p className="text-sm text-gray-600 mt-3 font-medium">
                  PNG, JPG, atau JPEG (Maks. 5MB)
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="nik_nip" className="text-gray-700 font-semibold text-base">
                  NIK/NIP <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="nik_nip"
                  value={formData.nik_nip}
                  onChange={(e) => handleChange("nik_nip", e.target.value)}
                  placeholder="Masukkan NIK atau NIP"
                  required
                  className={`bg-white border-2 focus:border-sky-500 h-12 text-base ${
                    errorMessage ? "border-red-300 focus:border-red-500" : "border-sky-200"
                  }`}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="nama" className="text-gray-700 font-semibold text-base">
                  Nama Guru <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="nama"
                  value={formData.nama}
                  onChange={(e) => handleChange("nama", e.target.value)}
                  placeholder="Masukkan nama lengkap"
                  required
                  className="bg-white border-2 border-sky-200 focus:border-sky-500 h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="no_telp" className="text-gray-700 font-semibold text-base">
                  No. Telepon <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="no_telp"
                  value={formData.no_telp}
                  onChange={(e) => handleChange("no_telp", e.target.value)}
                  placeholder="Contoh: 081234567890"
                  required
                  className="bg-white border-2 border-sky-200 focus:border-sky-500 h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="jabatan" className="text-gray-700 font-semibold text-base">
                  Jabatan <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.jabatan}
                  onValueChange={(value) => handleChange("jabatan", value)}
                  required
                >
                  <SelectTrigger className="bg-white border-2 border-sky-200 focus:border-sky-500 h-12 text-base">
                    <SelectValue placeholder="Pilih jabatan" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Guru BK">Guru BK</SelectItem>
                    <SelectItem value="Guru Wali Kelas">Guru Wali Kelas</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex justify-end gap-4 pt-6 border-t-2 border-sky-200">
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
                disabled={isLoading || uploading || validating}
                className="px-6 py-3 h-12 text-base font-semibold border-2 border-gray-300 hover:bg-gray-100"
              >
                <X className="w-5 h-5 mr-2" />
                Batal
              </Button>
              <Button
                type="submit"
                disabled={isLoading || uploading || validating}
                className="px-6 py-3 h-12 text-base font-semibold bg-gradient-to-r from-sky-400 to-gray-400 hover:from-sky-500 hover:to-gray-500 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                <Save className="w-5 h-5 mr-2" />
                {validating ? "Memvalidasi..." : isLoading ? "Menyimpan..." : guru ? "Update Data" : "Simpan Data"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}