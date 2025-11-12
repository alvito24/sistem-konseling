import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Pencil, Trash2, FileText, Image as ImageIcon, Video, Youtube, Download, ExternalLink, Hash, BookOpen } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";

const TIPE_COLORS = {
  "PDF": "bg-red-100 text-red-800 border-red-300",
  "Image": "bg-blue-100 text-blue-800 border-blue-300",
  "Video": "bg-purple-100 text-purple-800 border-purple-300",
  "YouTube": "bg-red-100 text-red-800 border-red-300"
};

const TIPE_ICONS = {
  "PDF": FileText,
  "Image": ImageIcon,
  "Video": Video,
  "YouTube": Youtube
};

export default function MateriKonselingList({ materiList, isLoading, onEdit, onDelete, isDeleting }) {
  if (isLoading) {
    return (
      <div className="space-y-4 mt-6">
        {Array(3).fill(0).map((_, i) => (
          <Card key={i} className="p-6">
            <div className="space-y-3">
              <Skeleton className="h-6 w-48" />
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-4 w-full" />
            </div>
          </Card>
        ))}
      </div>
    );
  }

  if (!materiList || materiList.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-sky-100 to-gray-200 rounded-full flex items-center justify-center">
          <FileText className="w-12 h-12 text-sky-500" />
        </div>
        <p className="text-gray-600 text-xl font-semibold mb-2">Belum ada bank materi konseling</p>
        <p className="text-gray-500">Klik tombol "Tambah Materi" untuk menambahkan materi baru</p>
      </div>
    );
  }

  const handleViewFile = (materi) => {
    if (materi.tipe_file === "YouTube") {
      window.open(materi.file_url, '_blank');
    } else {
      window.open(materi.file_url, '_blank');
    }
  };

  return (
    <div className="mt-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnimatePresence>
          {materiList.map((materi, index) => {
            const TipeIcon = TIPE_ICONS[materi.tipe_file];
            
            return (
              <motion.div
                key={materi.id}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 border-sky-200 bg-white transform hover:-translate-y-2">
                  {/* Header */}
                  <div className="bg-gradient-to-r from-sky-400 to-gray-400 p-4 border-b-2 border-sky-300">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center">
                          <TipeIcon className="w-5 h-5 text-sky-600" />
                        </div>
                        <div>
                          <p className="text-white font-bold flex items-center gap-2">
                            <Hash className="w-4 h-4" />
                            {materi.id_materi}
                          </p>
                          <p className="text-sky-50 text-xs">
                            {format(new Date(materi.created_date), 'dd MMM yyyy, HH:mm')}
                          </p>
                        </div>
                      </div>
                      <Badge className={`${TIPE_COLORS[materi.tipe_file]} border-2 font-bold flex items-center gap-1`}>
                        <TipeIcon className="w-3 h-3" />
                        {materi.tipe_file}
                      </Badge>
                    </div>
                  </div>

                  <div className="p-5">
                    {/* Judul Materi */}
                    <div className="mb-4 pb-4 border-b-2 border-sky-100">
                      <div className="flex items-start gap-3 bg-gradient-to-r from-sky-50 to-purple-50 p-4 rounded-xl">
                        <BookOpen className="w-6 h-6 text-sky-600 flex-shrink-0 mt-1" />
                        <div className="flex-1">
                          <p className="text-xs text-gray-500 font-medium mb-1">Judul Materi</p>
                          <h4 className="font-bold text-lg text-gray-900 leading-tight">{materi.judul_materi}</h4>
                        </div>
                      </div>
                    </div>

                    {/* File Preview */}
                    {materi.tipe_file === "Image" && (
                      <div className="mb-4 rounded-lg overflow-hidden border-2 border-sky-200">
                        <img 
                          src={materi.file_url} 
                          alt={materi.nama_file}
                          className="w-full h-48 object-cover"
                        />
                      </div>
                    )}

                    {materi.tipe_file === "YouTube" && (
                      <div className="mb-4 rounded-lg overflow-hidden border-2 border-red-300 bg-red-50 p-6 flex items-center justify-center">
                        <Youtube className="w-16 h-16 text-red-600" />
                      </div>
                    )}

                    {(materi.tipe_file === "PDF" || materi.tipe_file === "Video") && (
                      <div className="mb-4 rounded-lg overflow-hidden border-2 border-sky-200 bg-sky-50 p-6 flex items-center justify-center">
                        <TipeIcon className="w-16 h-16 text-sky-600" />
                      </div>
                    )}

                    {/* File Name */}
                    {materi.nama_file && (
                      <div className="mb-4 pb-4 border-b-2 border-sky-100">
                        <div className="flex items-center gap-2 bg-sky-50 p-3 rounded-lg">
                          <FileText className="w-4 h-4 text-sky-600 flex-shrink-0" />
                          <p className="text-sm text-gray-700 font-medium truncate">{materi.nama_file}</p>
                        </div>
                      </div>
                    )}

                    {/* Deskripsi */}
                    <div className="mb-4">
                      <p className="text-xs font-semibold text-gray-500 mb-2">Deskripsi:</p>
                      <p className="text-sm text-gray-700 bg-gray-50 p-4 rounded-lg leading-relaxed">
                        {materi.deskripsi}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="grid grid-cols-3 gap-3 mt-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewFile(materi)}
                        className="border-2 border-green-300 hover:bg-green-500 hover:text-white hover:border-green-500 font-semibold transition-all duration-300"
                      >
                        {materi.tipe_file === "YouTube" ? (
                          <>
                            <ExternalLink className="w-4 h-4 mr-1" />
                            Buka
                          </>
                        ) : (
                          <>
                            <Download className="w-4 h-4 mr-1" />
                            Lihat
                          </>
                        )}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onEdit(materi)}
                        className="border-2 border-sky-300 hover:bg-sky-400 hover:text-white hover:border-sky-400 font-semibold transition-all duration-300"
                      >
                        <Pencil className="w-4 h-4 mr-1" />
                        Edit
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onDelete(materi.id)}
                        disabled={isDeleting}
                        className="border-2 border-red-300 hover:bg-red-600 hover:text-white hover:border-red-600 font-semibold transition-all duration-300"
                      >
                        <Trash2 className="w-4 h-4 mr-1" />
                        Hapus
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}