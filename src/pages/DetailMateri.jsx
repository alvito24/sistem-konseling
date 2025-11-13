import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, FileText, Image as ImageIcon, Video, Youtube, Download, Calendar, ExternalLink } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { format } from "date-fns";

const TIPE_ICONS = {
  PDF: FileText,
  Image: ImageIcon,
  Video: Video,
  YouTube: Youtube,
};

const TIPE_COLORS = {
  PDF: "bg-red-100 text-red-800 border-red-300",
  Image: "bg-blue-100 text-blue-800 border-blue-300",
  Video: "bg-purple-100 text-purple-800 border-purple-300",
  YouTube: "bg-red-100 text-red-800 border-red-300",
};

export default function DetailMateri() {
  const [materiId, setMateriId] = useState(null);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    setMateriId(id);
  }, []);

  const { data: materi, isLoading } = useQuery({
    queryKey: ['materi', materiId],
    queryFn: async () => {
      const list = await base44.entities.BankMateriKonseling.list();
      return list.find(m => m.id === materiId);
    },
    enabled: !!materiId,
  });

  // Extract YouTube video ID
  const getYoutubeVideoId = (url) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto">
        <Card className="p-8">
          <Skeleton className="h-8 w-3/4 mb-4" />
          <Skeleton className="h-4 w-full mb-2" />
          <Skeleton className="h-4 w-2/3 mb-6" />
          <Skeleton className="h-96 w-full" />
        </Card>
      </div>
    );
  }

  if (!materi) {
    return (
      <div className="max-w-5xl mx-auto">
        <Alert variant="destructive">
          <AlertDescription>Materi tidak ditemukan</AlertDescription>
        </Alert>
      </div>
    );
  }

  const TipeIcon = TIPE_ICONS[materi.tipe_file] || FileText;
  const youtubeVideoId = materi.tipe_file === "YouTube" ? getYoutubeVideoId(materi.file_url) : null;

  return (
    <div className="max-w-5xl mx-auto">
      {/* Back Button */}
      <Link
        to={createPageUrl('BrowserMateri')}
        className="inline-flex items-center gap-2 text-teal-600 hover:text-teal-700 font-semibold mb-6 group"
      >
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        Kembali ke Browser Materi
      </Link>

      {/* Material Detail */}
      <Card className="border-2 border-teal-200 shadow-xl mb-6">
        <div className="bg-gradient-to-r from-teal-400 to-cyan-400 p-6 border-b-2 border-teal-300">
          <div className="flex flex-wrap items-center gap-4 mb-3">
            <Badge className={`${TIPE_COLORS[materi.tipe_file]} flex items-center gap-2 text-base px-4 py-2`}>
              <TipeIcon className="w-5 h-5" />
              {materi.tipe_file}
            </Badge>
            <div className="flex items-center gap-2 text-white/90">
              <Calendar className="w-4 h-4" />
              <span>{format(new Date(materi.created_date), 'dd MMMM yyyy')}</span>
            </div>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-3">{materi.judul_materi}</h1>
          <p className="text-white/90 text-lg">{materi.deskripsi}</p>
        </div>

        <CardContent className="p-6 md:p-8">
          {/* PDF Viewer */}
          {materi.tipe_file === "PDF" && (
            <div className="space-y-4">
              <div className="bg-gradient-to-br from-red-50 to-red-100 border-2 border-red-200 rounded-xl p-6">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-24 h-24 bg-gradient-to-br from-red-400 to-red-500 rounded-2xl flex items-center justify-center shadow-lg">
                    <FileText className="w-12 h-12 text-white" />
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Dokumen PDF</h3>
                    <p className="text-gray-600 mb-4">{materi.nama_file}</p>
                    <div className="flex flex-wrap gap-3 justify-center">
                      <Button
                        onClick={() => window.open(materi.file_url, '_blank')}
                        className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700"
                      >
                        <ExternalLink className="w-5 h-5 mr-2" />
                        Buka PDF
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => {
                          const link = document.createElement('a');
                          link.href = materi.file_url;
                          link.download = materi.nama_file;
                          link.click();
                        }}
                        className="border-2 border-red-300 text-red-700 hover:bg-red-50"
                      >
                        <Download className="w-5 h-5 mr-2" />
                        Download
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Embedded PDF Viewer */}
              <div className="border-2 border-gray-300 rounded-xl overflow-hidden bg-gray-100">
                <iframe
                  src={`${materi.file_url}#view=FitH`}
                  className="w-full h-[600px] md:h-[800px]"
                  title={materi.judul_materi}
                />
              </div>
            </div>
          )}

          {/* Image Viewer */}
          {materi.tipe_file === "Image" && (
            <div className="space-y-4">
              <div className="border-2 border-blue-200 rounded-xl overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100 p-4">
                <img 
                  src={materi.file_url} 
                  alt={materi.judul_materi}
                  className="w-full h-auto rounded-lg shadow-lg"
                />
              </div>
              <div className="flex justify-center">
                <Button
                  variant="outline"
                  onClick={() => window.open(materi.file_url, '_blank')}
                  className="border-2 border-blue-300 text-blue-700 hover:bg-blue-50"
                >
                  <ExternalLink className="w-5 h-5 mr-2" />
                  Buka Gambar di Tab Baru
                </Button>
              </div>
            </div>
          )}

          {/* Video Player */}
          {materi.tipe_file === "Video" && (
            <div className="space-y-4">
              <div className="border-2 border-purple-200 rounded-xl overflow-hidden bg-black">
                <video 
                  controls 
                  className="w-full"
                  src={materi.file_url}
                >
                  Browser Anda tidak mendukung pemutar video.
                </video>
              </div>
              <div className="flex justify-center gap-3">
                <Button
                  onClick={() => window.open(materi.file_url, '_blank')}
                  className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700"
                >
                  <ExternalLink className="w-5 h-5 mr-2" />
                  Buka Video
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    const link = document.createElement('a');
                    link.href = materi.file_url;
                    link.download = materi.nama_file;
                    link.click();
                  }}
                  className="border-2 border-purple-300 text-purple-700 hover:bg-purple-50"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download
                </Button>
              </div>
            </div>
          )}

          {/* YouTube Player */}
          {materi.tipe_file === "YouTube" && youtubeVideoId && (
            <div className="space-y-4">
              <div className="border-2 border-red-200 rounded-xl overflow-hidden bg-black shadow-2xl">
                <iframe
                  width="100%"
                  height="600"
                  src={`https://www.youtube.com/embed/${youtubeVideoId}`}
                  title={materi.judul_materi}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full aspect-video"
                />
              </div>
              <div className="flex justify-center">
                <Button
                  variant="outline"
                  onClick={() => window.open(materi.file_url, '_blank')}
                  className="border-2 border-red-300 text-red-700 hover:bg-red-50"
                >
                  <Youtube className="w-5 h-5 mr-2" />
                  Buka di YouTube
                </Button>
              </div>
            </div>
          )}

          {/* Material Info Card */}
          <Card className="mt-6 bg-gradient-to-br from-teal-50 to-cyan-50 border-2 border-teal-200">
            <CardContent className="p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-teal-600" />
                Informasi Materi
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">ID Materi</p>
                  <p className="font-semibold text-gray-900">{materi.id_materi}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Nama File</p>
                  <p className="font-semibold text-gray-900">{materi.nama_file}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Tipe File</p>
                  <Badge className={TIPE_COLORS[materi.tipe_file]}>
                    {materi.tipe_file}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Tanggal Ditambahkan</p>
                  <p className="font-semibold text-gray-900">
                    {format(new Date(materi.created_date), 'dd MMMM yyyy, HH:mm')}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
}