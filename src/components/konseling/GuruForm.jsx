import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Save, X, Upload, Image } from "lucide-react";

export default function GuruForm({ guru, onSubmit, onCancel, isLoading }) {
  const [formData, setFormData] = useState(
    guru || {
      nama: "",
      no_telp: "",
      jabatan: "",
      foto_url: "",
    }
  );
  const [uploading, setUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(guru?.foto_url || "");

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validasi file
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
      <Card className="border-2 border-blue-200 bg-blue-50/50">
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Foto Upload Section */}
            <div className="flex flex-col items-center gap-4 pb-4 border-b">
              <div className="relative">
                {previewUrl ? (
                  <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-blue-200 shadow-lg">
                    <img 
                      src={previewUrl} 
                      alt="Preview" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center border-4 border-gray-300">
                    <Image className="w-12 h-12 text-gray-400" />
                  </div>
                )}
              </div>
              
              <div className="text-center">
                <Label 
                  htmlFor="foto" 
                  className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 bg-white border-2 border-blue-300 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  <Upload className="w-4 h-4" />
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
                <p className="text-xs text-gray-500 mt-2">
                  PNG, JPG, atau JPEG (Maks. 5MB)
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="nama" className="text-gray-700 font-medium">
                  Nama Guru <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="nama"
                  value={formData.nama}
                  onChange={(e) => handleChange("nama", e.target.value)}
                  placeholder="Masukkan nama lengkap"
                  required
                  className="bg-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="no_telp" className="text-gray-700 font-medium">
                  No. Telepon <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="no_telp"
                  value={formData.no_telp}
                  onChange={(e) => handleChange("no_telp", e.target.value)}
                  placeholder="Contoh: 081234567890"
                  required
                  className="bg-white"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="jabatan" className="text-gray-700 font-medium">
                  Jabatan <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.jabatan}
                  onValueChange={(value) => handleChange("jabatan", value)}
                  required
                >
                  <SelectTrigger className="bg-white">
                    <SelectValue placeholder="Pilih jabatan" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Guru BK">Guru BK</SelectItem>
                    <SelectItem value="Guru Wali Kelas">Guru Wali Kelas</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
                disabled={isLoading || uploading}
              >
                <X className="w-4 h-4 mr-2" />
                Batal
              </Button>
              <Button
                type="submit"
                disabled={isLoading || uploading}
                className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
              >
                <Save className="w-4 h-4 mr-2" />
                {isLoading ? "Menyimpan..." : guru ? "Update" : "Simpan"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}