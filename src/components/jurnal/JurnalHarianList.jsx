import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Pencil, Trash2, BookText, User, Calendar, Hash, FileText } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";

const JENIS_COLORS = {
  "Private": "bg-red-100 text-red-800 border-red-300",
  "Public": "bg-green-100 text-green-800 border-green-300"
};

const JENIS_ICONS = {
  "Private": "🔒",
  "Public": "🌐"
};

export default function JurnalHarianList({ jurnalList, isLoading, onEdit, onDelete, isDeleting }) {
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

  if (!jurnalList || jurnalList.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-sky-100 to-gray-200 rounded-full flex items-center justify-center">
          <BookText className="w-12 h-12 text-sky-500" />
        </div>
        <p className="text-gray-600 text-xl font-semibold mb-2">Belum ada jurnal harian</p>
        <p className="text-gray-500">Klik tombol "Tambah Jurnal" untuk menambahkan jurnal baru</p>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnimatePresence>
          {jurnalList.map((jurnal, index) => {
            return (
              <motion.div
                key={jurnal.id}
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
                          <BookText className="w-5 h-5 text-sky-600" />
                        </div>
                        <div>
                          <p className="text-white font-bold flex items-center gap-2">
                            <Hash className="w-4 h-4" />
                            {jurnal.no_jurnal}
                          </p>
                          <p className="text-sky-50 text-xs flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {format(new Date(jurnal.created_date), 'dd MMM yyyy, HH:mm')}
                          </p>
                        </div>
                      </div>
                      <Badge className={`${JENIS_COLORS[jurnal.jenis]} border-2 font-bold`}>
                        {JENIS_ICONS[jurnal.jenis]} {jurnal.jenis}
                      </Badge>
                    </div>
                  </div>

                  <div className="p-5">
                    {/* Student Info */}
                    <div className="flex items-center gap-3 bg-gradient-to-r from-sky-50 to-blue-50 p-4 rounded-xl mb-4 border-2 border-sky-200">
                      <div className="w-10 h-10 bg-sky-300 rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-500 font-medium">Siswa</p>
                        <p className="font-bold text-gray-900 truncate">{jurnal.nama_siswa}</p>
                        <p className="text-sm text-gray-600">NIS: {jurnal.nis}</p>
                      </div>
                    </div>

                    {/* Judul Jurnal */}
                    <div className="mb-4 pb-4 border-b-2 border-sky-100">
                      <p className="text-xs font-semibold text-gray-500 mb-2">Judul:</p>
                      <h4 className="font-bold text-lg text-gray-900 leading-tight">{jurnal.judul_jurnal}</h4>
                    </div>

                    {/* Deskripsi */}
                    <div className="mb-4">
                      <p className="text-xs font-semibold text-gray-500 mb-2">Deskripsi:</p>
                      <p className="text-sm text-gray-700 bg-gray-50 p-4 rounded-lg leading-relaxed line-clamp-3">
                        {jurnal.deskripsi}
                      </p>
                    </div>

                    {/* Rekomendasi Guru BK */}
                    {jurnal.rekomendasi_guru_bk && (
                      <div className="mb-4 bg-amber-50 border-2 border-amber-200 rounded-lg p-4">
                        <p className="text-xs font-semibold text-amber-700 mb-2 flex items-center gap-2">
                          <FileText className="w-4 h-4" />
                          Rekomendasi Guru BK:
                        </p>
                        <p className="text-sm text-gray-700 leading-relaxed">
                          {jurnal.rekomendasi_guru_bk}
                        </p>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex gap-3 mt-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onEdit(jurnal)}
                        className="flex-1 border-2 border-sky-300 hover:bg-sky-400 hover:text-white hover:border-sky-400 font-semibold transition-all duration-300"
                      >
                        <Pencil className="w-4 h-4 mr-2" />
                        Edit
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onDelete(jurnal.id)}
                        disabled={isDeleting}
                        className="flex-1 border-2 border-red-300 hover:bg-red-600 hover:text-white hover:border-red-600 font-semibold transition-all duration-300"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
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