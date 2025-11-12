import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Save, X, Upload, FileText, Image as ImageIcon, Video, Youtube, AlertCircle, Link as LinkIcon, CheckCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

const TIPE_FILE = ["PDF", "Image", "Video", "YouTube"];

// Generate unique ID for materi
const generateMateriId = () => {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 1000);
  return `MTR-${timestamp}-${random}`;
};

export default function MateriKonselingForm({ materi, onSubmit, onCancel, isLoading }) {
  const [formData, setFormData] = useState(
    materi || {
      id_materi: "",
      judul_materi: "",
      deskripsi: "",
      file_url: "",
      tipe_file: "",
      nama_file: "",
    }
  );
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [errorMessage, setErrorMessage] = useState("");
  const [validating, setValidating] = useState(false);
  const [youtubeLink, setYoutubeLink] = useState(materi?.tipe_file === "YouTube" ? materi.file_url : "");

  // Generate ID Materi automatically when creating new materi
  useEffect(() => {
    if (!materi && !formData.id_materi) {
      setFormData((prev) => ({ ...prev, id_materi: generateMateriId() }));
    }
  }, [materi]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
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
    setUploadProgress(0);

    // Simulate progress animation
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
        setFormData((prev) => ({
          ...prev,
          file_url: file_url,
          tipe_file: tipeFile,
          nama_file: file.name,
        }));
        // Clear YouTube link when file is uploaded
        setYoutubeLink("");
        setUploading(false);
        setUploadProgress(0);
      }, 500);
    } catch (error) {
      clearInterval(progressInterval);
      setUploading(false);
      setUploadProgress(0);
      alert("Gagal mengupload file. Silakan coba lagi.");
    }
  };

  const handleYoutubeLink = (link) => {
    setYoutubeLink(link);
    if (link.trim()) {
      setFormData((prev) => ({
        ...prev,
        file_url: link,
        tipe_file: "YouTube",
        nama_file: "YouTube Video",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setValidating(true);

    try {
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

            <div className="grid grid-cols-1 gap-6">
              <div className="space-y-2">
                <Label htmlFor="judul_materi" className="text-gray-700 font-semibold text-base">
                  Judul Materi <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="judul_materi"
                  value={formData.judul_materi}
                  onChange={(e) => handleChange("judul_materi", e.target.value)}
                  placeholder="Masukkan judul materi konseling"
                  required
                  className="bg-white border-2 border-sky-200 focus:border-sky-500 h-12 text-base"
                />
              </div>

              <div className="space-y-2">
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

            {/* File Upload Section */}
            <div className="border-2 border-sky-200 rounded-xl p-6 bg-gradient-to-br from-sky-50/50 to-white">
              <div className="flex flex-col items-center gap-4">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-sky-100 to-gray-200 flex items-center justify-center border-4 border-sky-300 shadow-lg">
                  {uploading ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <Upload className="w-12 h-12 text-sky-600" />
                    </motion.div>
                  ) : uploadProgress === 100 ? (
                    <CheckCircle className="w-12 h-12 text-green-500" />
                  ) : (
                    getFileIcon()
                  )}
                </div>
                
                {/* Upload Progress Bar */}
                {uploading && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full space-y-2"
                  >
                    <Progress value={uploadProgress} className="h-3" />
                    <div className="flex justify-between items-center">
                      <p className="text-sm font-semibold text-sky-600 animate-pulse">
                        Mengupload file...
                      </p>
                      <p className="text-sm font-bold text-sky-700">
                        {uploadProgress}%
                      </p>
                    </div>
                  </motion.div>
                )}

                {formData.nama_file && !uploading && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center bg-green-50 border-2 border-green-300 rounded-lg p-3 w-full"
                  >
                    <div className="flex items-center justify-center gap-2 mb-1">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <p className="text-sm font-semibold text-green-700">File berhasil diupload</p>
                    </div>
                    <p className="text-sm font-semibold text-gray-700">{formData.nama_file}</p>
                    <p className="text-xs text-gray-500">Tipe: {formData.tipe_file}</p>
                  </motion.div>
                )}
                
                <div className="text-center w-full">
                  <Label 
                    htmlFor="file_materi" 
                    className={`cursor-pointer inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-sky-400 to-gray-400 text-white font-semibold rounded-xl hover:from-sky-500 hover:to-gray-500 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 ${
                      uploading ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                  >
                    <Upload className="w-5 h-5" />
                    {uploading ? "Mengupload..." : formData.file_url && formData.tipe_file !== "YouTube" ? "Ganti File" : "Upload File"}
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

                {/* Divider */}
                <div className="flex items-center gap-4 w-full my-2">
                  <div className="flex-1 h-px bg-gray-300"></div>
                  <span className="text-sm text-gray-500 font-semibold">ATAU</span>
                  <div className="flex-1 h-px bg-gray-300"></div>
                </div>

                {/* YouTube Link Section */}
                <div className="w-full space-y-2">
                  <Label htmlFor="youtube_link" className="text-gray-700 font-semibold text-base flex items-center gap-2 justify-center">
                    <Youtube className="w-5 h-5 text-red-600" />
                    Link YouTube
                  </Label>
                  <Input
                    id="youtube_link"
                    value={youtubeLink}
                    onChange={(e) => handleYoutubeLink(e.target.value)}
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="bg-white border-2 border-sky-200 focus:border-sky-500 h-12 text-base"
                    disabled={formData.file_url && formData.tipe_file !== "YouTube"}
                  />
                  <p className="text-sm text-gray-500 italic text-center">
                    Salin dan tempelkan link video YouTube
                  </p>
                </div>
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
                {validating ? "Memvalidasi..." : isLoading ? "Menyimpan..." : materi ? "Update Materi" : "Simpan Materi"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}