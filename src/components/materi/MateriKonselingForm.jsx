import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Save, X, Upload, FileText, Image as ImageIcon, Video, Youtube, AlertCircle, Link as LinkIcon } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

const TIPE_FILE = ["PDF", "Image", "Video", "YouTube"];

export default function MateriKonselingForm({ materi, onSubmit, onCancel, isLoading }) {
  const [formData, setFormData] = useState(
    materi || {
      id_materi: "",
      deskripsi: "",
      file_url: "",
      tipe_file: "",
      nama_file: "",
    }
  );
  const [uploading, setUploading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [validating, setValidating] = useState(false);
  const [uploadMethod, setUploadMethod] = useState(materi?.tipe_file === "YouTube" ? "youtube" : "file");

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field === "id_materi") {
      setErrorMessage("");
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const fileType = file.type;
    let tipeFile = "";
    
    if (fileType === "application/pdf") {
      tipeFile = "PDF";
    } else if (fileType.startsWith("image/")) {
      tipeFile = "Image";
    } else if (fileType.startsWith("video/")) {
      tipeFile = "Video";
    } else {
      alert("Format file tidak didukung. Harap pilih file PDF, gambar (PNG/JPG), atau video.");
      return;
    }

    if (file.size > 50 * 1024 * 1024) {
      alert("Ukuran file maksimal 50MB");
      return;
    }

    setUploading(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      setFormData((prev) => ({
        ...prev,
        file_url: file_url,
        tipe_file: tipeFile,
        nama_file: file.name,
      }));
    } catch (error) {
      alert("Gagal mengupload file. Silakan coba lagi.");
    }
    setUploading(false);
  };

  const handleYoutubeLink = (link) => {
    setFormData((prev) => ({
      ...prev,
      file_url: link,
      tipe_file: "YouTube",
      nama_file: "YouTube Video",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setValidating(true);

    try {
      // Check if ID Materi already exists
      const existingMateri = await base44.entities.BankMateriKonseling.filter({ id_materi: formData.id_materi });
      
      // If editing, exclude current materi from duplicate check
      const isDuplicate = materi 
        ? existingMateri.some(m => m.id !== materi.id)
        : existingMateri.length > 0;

      if (isDuplicate) {
        setErrorMessage(`ID Materi "${formData.id_materi}" sudah terdaftar. Silakan gunakan ID yang berbeda.`);
        setValidating(false);
        return;
      }

      if (!formData.file_url) {
        setErrorMessage("Harap upload file atau masukkan link YouTube.");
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

  const getFileIcon = () => {
    switch (formData.tipe_file) {
      case "PDF": return <FileText className="w-12 h-12 text-red-500" />;
      case "Image": return <ImageIcon className="w-12 h-12 text-blue-500" />;
      case "Video": return <Video className="w-12 h-12 text-purple-500" />;
      case "YouTube": return <Youtube className="w-12 h-12 text-red-600" />;
      default: return <Upload className="w-12 h-12 text-gray-400" />;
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
            <FileText className="w-6 h-6" />
            {materi ? "Edit Bank Materi Konseling" : "Tambah Bank Materi Konseling Baru"}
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
                <Label htmlFor="id_materi" className="text-gray-700 font-semibold text-base">
                  ID Materi <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="id_materi"
                  value={formData.id_materi}
                  onChange={(e) => handleChange("id_materi", e.target.value)}
                  placeholder="Masukkan ID Materi"
                  required
                  className={`bg-white border-2 focus:border-sky-500 h-12 text-base ${
                    errorMessage ? "border-red-300 focus:border-red-500" : "border-sky-200"
                  }`}
                />
              </div>

              <div className="space-y-2">
                <Label className="text-gray-700 font-semibold text-base">
                  Metode Input <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={uploadMethod}
                  onValueChange={setUploadMethod}
                  disabled={materi}
                >
                  <SelectTrigger className="bg-white border-2 border-sky-200 focus:border-sky-500 h-12 text-base">
                    <SelectValue placeholder="Pilih metode" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="file">Upload File</SelectItem>
                    <SelectItem value="youtube">Link YouTube</SelectItem>
                  </SelectContent>
                </Select>
                {materi && (
                  <p className="text-sm text-gray-500 italic">
                    Metode input tidak dapat diubah saat edit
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
                  placeholder="Tuliskan deskripsi materi konseling..."
                  required
                  className="bg-white border-2 border-sky-200 focus:border-sky-500 h-32 text-base"
                />
              </div>
            </div>

            {/* File Upload or YouTube Link Section */}
            <div className="border-2 border-sky-200 rounded-xl p-6 bg-gradient-to-br from-sky-50/50 to-white">
              {uploadMethod === "file" ? (
                <>
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-sky-100 to-gray-200 flex items-center justify-center border-4 border-sky-300 shadow-lg">
                      {getFileIcon()}
                    </div>
                    
                    {formData.nama_file && (
                      <div className="text-center">
                        <p className="text-sm font-semibold text-gray-700">{formData.nama_file}</p>
                        <p className="text-xs text-gray-500">Tipe: {formData.tipe_file}</p>
                      </div>
                    )}
                    
                    <div className="text-center">
                      <Label 
                        htmlFor="file_materi" 
                        className="cursor-pointer inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-sky-400 to-gray-400 text-white font-semibold rounded-xl hover:from-sky-500 hover:to-gray-500 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                      >
                        <Upload className="w-5 h-5" />
                        {uploading ? "Mengupload..." : formData.file_url ? "Ganti File" : "Upload File"}
                      </Label>
                      <Input
                        id="file_materi"
                        type="file"
                        accept=".pdf,.png,.jpg,.jpeg,.mp4,.avi,.mov,.wmv,.flv,.mkv,.webm"
                        onChange={handleFileUpload}
                        disabled={uploading}
                        className="hidden"
                      />
                      <p className="text-sm text-gray-600 mt-3 font-medium">
                        PDF, PNG, JPG, atau Video (Maks. 50MB)
                      </p>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-red-100 to-red-200 flex items-center justify-center border-4 border-red-300 shadow-lg">
                      <Youtube className="w-16 h-16 text-red-600" />
                    </div>
                    
                    <div className="w-full space-y-2">
                      <Label htmlFor="youtube_link" className="text-gray-700 font-semibold text-base flex items-center gap-2">
                        <LinkIcon className="w-4 h-4" />
                        Link YouTube <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="youtube_link"
                        value={formData.tipe_file === "YouTube" ? formData.file_url : ""}
                        onChange={(e) => handleYoutubeLink(e.target.value)}
                        placeholder="https://www.youtube.com/watch?v=..."
                        className="bg-white border-2 border-sky-200 focus:border-sky-500 h-12 text-base"
                      />
                      <p className="text-sm text-gray-500 italic">
                        Salin dan tempelkan link video YouTube
                      </p>
                    </div>
                  </div>
                </>
              )}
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
                {validating ? "Memvalidasi..." : isLoading ? "Menyimpan..." : materi ? "Update Materi" : "Simpan Materi"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}