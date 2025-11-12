import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Save, X, Upload, Image, User, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

const JENIS_KELAMIN = ["Laki-laki", "Perempuan"];
const JURUSAN = [
  "Teknik Komputer Jaringan (TKJ)",
  "Teknik Kendaraan Ringan Otomotif (TKRO)",
  "Otomatisasi Tata Kelola Perkantoran (OTKP)",
  "Multimedia (MM)"
];
const RENCANA_KARIR = ["Bekerja", "Kuliah"];

export default function SiswaForm({ siswa, onSubmit, onCancel, isLoading }) {
  const [formData, setFormData] = useState(
    siswa || {
      nis: "",
      nama: "",
      jenis_kelamin: "",
      no_hp: "",
      jurusan: "",
      minat_bakat: "",
      rencana_karir: "",
      foto_url: "",
    }
  );
  const [uploading, setUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(siswa?.foto_url || "");
  const [errorMessage, setErrorMessage] = useState("");
  const [validating, setValidating] = useState(false);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field === "nis") {
      setErrorMessage("");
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
      // Check if NIS already exists
      const existingSiswa = await base44.entities.Siswa.filter({ nis: formData.nis });
      
      // If editing, exclude current siswa from duplicate check
      const isDuplicate = siswa 
        ? existingSiswa.some(s => s.id !== siswa.id)
        : existingSiswa.length > 0;

      if (isDuplicate) {
        setErrorMessage(`NIS "${formData.nis}" sudah terdaftar. Silakan gunakan NIS yang berbeda.`);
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
            <User className="w-6 h-6" />
            {siswa ? "Edit Data Siswa" : "Tambah Data Siswa Baru"}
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
                  <User className="w-5 h-5 text-white" />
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
                <Label htmlFor="nis" className="text-gray-700 font-semibold text-base">
                  NIS <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="nis"
                  value={formData.nis}
                  onChange={(e) => handleChange("nis", e.target.value)}
                  placeholder="Masukkan NIS"
                  required
                  className={`bg-white border-2 focus:border-sky-500 h-12 text-base ${
                    errorMessage ? "border-red-300 focus:border-red-500" : "border-sky-200"
                  }`}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="nama" className="text-gray-700 font-semibold text-base">
                  Nama Lengkap <span className="text-red-500">*</span>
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
                <Label htmlFor="jenis_kelamin" className="text-gray-700 font-semibold text-base">
                  Jenis Kelamin <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.jenis_kelamin}
                  onValueChange={(value) => handleChange("jenis_kelamin", value)}
                  required
                >
                  <SelectTrigger className="bg-white border-2 border-sky-200 focus:border-sky-500 h-12 text-base">
                    <SelectValue placeholder="Pilih jenis kelamin" />
                  </SelectTrigger>
                  <SelectContent>
                    {JENIS_KELAMIN.map((jk) => (
                      <SelectItem key={jk} value={jk}>
                        {jk}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="no_hp" className="text-gray-700 font-semibold text-base">
                  No. HP <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="no_hp"
                  value={formData.no_hp}
                  onChange={(e) => handleChange("no_hp", e.target.value)}
                  placeholder="Contoh: 081234567890"
                  required
                  className="bg-white border-2 border-sky-200 focus:border-sky-500 h-12 text-base"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="jurusan" className="text-gray-700 font-semibold text-base">
                  Jurusan <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.jurusan}
                  onValueChange={(value) => handleChange("jurusan", value)}
                  required
                >
                  <SelectTrigger className="bg-white border-2 border-sky-200 focus:border-sky-500 h-12 text-base">
                    <SelectValue placeholder="Pilih jurusan" />
                  </SelectTrigger>
                  <SelectContent>
                    {JURUSAN.map((jurusan) => (
                      <SelectItem key={jurusan} value={jurusan}>
                        {jurusan}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="minat_bakat" className="text-gray-700 font-semibold text-base">
                  Minat & Bakat
                </Label>
                <Textarea
                  id="minat_bakat"
                  value={formData.minat_bakat}
                  onChange={(e) => handleChange("minat_bakat", e.target.value)}
                  placeholder="Tuliskan minat dan bakat siswa..."
                  className="bg-white border-2 border-sky-200 focus:border-sky-500 h-24 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="rencana_karir" className="text-gray-700 font-semibold text-base">
                  Rencana Karir
                </Label>
                <Select
                  value={formData.rencana_karir}
                  onValueChange={(value) => handleChange("rencana_karir", value)}
                >
                  <SelectTrigger className="bg-white border-2 border-sky-200 focus:border-sky-500 h-12 text-base">
                    <SelectValue placeholder="Pilih rencana karir" />
                  </SelectTrigger>
                  <SelectContent>
                    {RENCANA_KARIR.map((karir) => (
                      <SelectItem key={karir} value={karir}>
                        {karir}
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
                {validating ? "Memvalidasi..." : isLoading ? "Menyimpan..." : siswa ? "Update Data" : "Simpan Data"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}