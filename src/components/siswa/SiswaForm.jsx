import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { Save, X, Upload, GraduationCap, AlertCircle, CheckCircle, Image as ImageIcon, Eye, EyeOff, Lock } from "lucide-react";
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
      password: "",
      jenis_kelamin: "",
      no_hp: "",
      jurusan: "",
      minat_bakat: "",
      rencana_karir: "",
      foto_url: "",
    }
  );
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [previewUrl, setPreviewUrl] = useState(siswa?.foto_url || "");
  const [errorMessage, setErrorMessage] = useState("");
  const [validating, setValidating] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field === "nis") {
      setErrorMessage("");
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Harap pilih file gambar (PNG, JPG, JPEG)");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Ukuran file maksimal 5MB");
      return;
    }

    setUploading(true);
    setUploadProgress(0);

    const progressInterval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + 10;
      });
    }, 200);

    try {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      
      clearInterval(progressInterval);
      setUploadProgress(100);
      
      setTimeout(() => {
        setFormData((prev) => ({ ...prev, foto_url: file_url }));
        setPreviewUrl(file_url);
        setUploading(false);
        setUploadProgress(0);
      }, 500);
    } catch (error) {
      clearInterval(progressInterval);
      setUploading(false);
      setUploadProgress(0);
      alert("Gagal mengupload foto. Silakan coba lagi.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setValidating(true);

    try {
      if (!siswa) {
        const existingSiswa = await base44.entities.Siswa.filter({ nis: formData.nis });
        if (existingSiswa.length > 0) {
          setErrorMessage("NIS sudah terdaftar. Harap gunakan NIS yang berbeda.");
          setValidating(false);
          return;
        }
      }

      if (!formData.password || formData.password.length < 6) {
        setErrorMessage("Password minimal 6 karakter.");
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
      <Card className="border-2 border-purple-300 shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-purple-200 via-pink-200 to-purple-200 p-6 border-b-2 border-purple-300">
          <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <GraduationCap className="w-6 h-6" />
            {siswa ? "Edit Data Siswa" : "Tambah Siswa Baru"}
          </h3>
        </div>
        <CardContent className="p-6 md:p-8 bg-gradient-to-br from-white to-purple-50/30">
          <form onSubmit={handleSubmit} className="space-y-6">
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
                <Label htmlFor="nis" className="text-gray-700 font-semibold text-base">
                  NIS <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="nis"
                  value={formData.nis}
                  onChange={(e) => handleChange("nis", e.target.value)}
                  placeholder="Masukkan NIS siswa"
                  required
                  disabled={!!siswa}
                  className="bg-white border-2 border-purple-200 focus:border-purple-500 h-12 text-base"
                />
                {!!siswa && (
                  <p className="text-xs text-gray-500 italic">NIS tidak dapat diubah</p>
                )}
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
                  className="bg-white border-2 border-purple-200 focus:border-purple-500 h-12 text-base"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="password" className="text-gray-700 font-semibold text-base flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  Password <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) => handleChange("password", e.target.value)}
                    placeholder="Masukkan password (minimal 6 karakter)"
                    required
                    className="bg-white border-2 border-purple-200 focus:border-purple-500 h-12 text-base pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                <div className="flex items-center space-x-2 mt-2">
                  <Checkbox
                    id="show-password"
                    checked={showPassword}
                    onCheckedChange={setShowPassword}
                  />
                  <Label
                    htmlFor="show-password"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    Tampilkan password
                  </Label>
                </div>
                <p className="text-xs text-gray-500 italic">
                  Password minimal 6 karakter untuk keamanan akun
                </p>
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
                  <SelectTrigger className="bg-white border-2 border-purple-200 focus:border-purple-500 h-12 text-base">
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
                  Nomor HP <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="no_hp"
                  value={formData.no_hp}
                  onChange={(e) => handleChange("no_hp", e.target.value)}
                  placeholder="Masukkan nomor HP"
                  required
                  className="bg-white border-2 border-purple-200 focus:border-purple-500 h-12 text-base"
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
                  <SelectTrigger className="bg-white border-2 border-purple-200 focus:border-purple-500 h-12 text-base">
                    <SelectValue placeholder="Pilih jurusan" />
                  </SelectTrigger>
                  <SelectContent>
                    {JURUSAN.map((j) => (
                      <SelectItem key={j} value={j}>
                        {j}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="minat_bakat" className="text-gray-700 font-semibold text-base">
                  Minat dan Bakat
                </Label>
                <Textarea
                  id="minat_bakat"
                  value={formData.minat_bakat}
                  onChange={(e) => handleChange("minat_bakat", e.target.value)}
                  placeholder="Tuliskan minat dan bakat siswa..."
                  className="bg-white border-2 border-purple-200 focus:border-purple-500 h-24 text-base"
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
                  <SelectTrigger className="bg-white border-2 border-purple-200 focus:border-purple-500 h-12 text-base">
                    <SelectValue placeholder="Pilih rencana karir" />
                  </SelectTrigger>
                  <SelectContent>
                    {RENCANA_KARIR.map((rk) => (
                      <SelectItem key={rk} value={rk}>
                        {rk}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Photo Upload Section */}
            <div className="border-2 border-purple-200 rounded-xl p-6 bg-gradient-to-br from-purple-50/50 to-white">
              <div className="flex flex-col items-center gap-4">
                <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-purple-100 to-pink-200 flex items-center justify-center border-4 border-purple-300 shadow-lg overflow-hidden">
                  {uploading ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <Upload className="w-16 h-16 text-purple-600" />
                    </motion.div>
                  ) : previewUrl ? (
                    <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <ImageIcon className="w-16 h-16 text-purple-400" />
                  )}
                </div>
                
                {uploading && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full space-y-2"
                  >
                    <Progress value={uploadProgress} className="h-3" />
                    <div className="flex justify-between items-center">
                      <p className="text-sm font-semibold text-purple-600 animate-pulse">
                        Mengupload foto...
                      </p>
                      <p className="text-sm font-bold text-purple-700">
                        {uploadProgress}%
                      </p>
                    </div>
                  </motion.div>
                )}

                {previewUrl && !uploading && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center bg-green-50 border-2 border-green-300 rounded-lg p-3 w-full"
                  >
                    <div className="flex items-center justify-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <p className="text-sm font-semibold text-green-700">Foto berhasil diupload</p>
                    </div>
                  </motion.div>
                )}
                
                <div className="text-center w-full">
                  <Label 
                    htmlFor="foto_siswa" 
                    className={`cursor-pointer inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-400 to-pink-400 text-white font-semibold rounded-xl hover:from-purple-500 hover:to-pink-500 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 ${
                      uploading ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                  >
                    <Upload className="w-5 h-5" />
                    {uploading ? "Mengupload..." : previewUrl ? "Ganti Foto" : "Upload Foto"}
                  </Label>
                  <Input
                    id="foto_siswa"
                    type="file"
                    accept="image/png,image/jpg,image/jpeg"
                    onChange={handleFileUpload}
                    disabled={uploading}
                    className="hidden"
                  />
                  <p className="text-sm text-gray-600 mt-3 font-medium">
                    PNG, JPG, atau JPEG (Maks. 5MB)
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-4 pt-6 border-t-2 border-purple-200">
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
                className="px-6 py-3 h-12 text-base font-semibold bg-gradient-to-r from-purple-400 to-pink-400 hover:from-purple-500 hover:to-pink-500 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                <Save className="w-5 h-5 mr-2" />
                {validating ? "Memvalidasi..." : isLoading ? "Menyimpan..." : siswa ? "Update Siswa" : "Simpan Siswa"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}