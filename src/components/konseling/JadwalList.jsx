import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Pencil, Trash2, Calendar, Clock, MapPin, User } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const HARI_COLORS = {
  "Senin": "from-blue-500 to-blue-600",
  "Selasa": "from-green-500 to-green-600",
  "Rabu": "from-yellow-500 to-yellow-600",
  "Kamis": "from-purple-500 to-purple-600",
  "Jumat": "from-pink-500 to-pink-600",
  "Sabtu": "from-orange-500 to-orange-600",
};

export default function JadwalList({ jadwalList, isLoading, onEdit, onDelete, isDeleting }) {
  if (isLoading) {
    return (
      <div className="space-y-4 mt-6">
        {Array(3).fill(0).map((_, i) => (
          <Card key={i} className="p-6">
            <div className="space-y-3">
              <Skeleton className="h-6 w-48" />
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-4 w-40" />
            </div>
          </Card>
        ))}
      </div>
    );
  }

  if (!jadwalList || jadwalList.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center">
          <Calendar className="w-12 h-12 text-blue-500" />
        </div>
        <p className="text-gray-600 text-xl font-semibold mb-2">Belum ada jadwal konseling</p>
        <p className="text-gray-500">Klik tombol "Tambah Jadwal" untuk menambahkan jadwal</p>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {jadwalList.map((jadwal, index) => (
            <motion.div
              key={jadwal.id}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 border-blue-200 bg-white transform hover:-translate-y-2">
                {/* Header with gradient based on day */}
                <div className={`h-20 bg-gradient-to-r ${HARI_COLORS[jadwal.hari_konseling]} relative`}>
                  <div className="absolute inset-0 bg-black/10"></div>
                  <div className="relative h-full flex items-center justify-center">
                    <Badge className="bg-white/90 text-gray-900 border-0 text-base py-2 px-4 shadow-lg font-bold">
                      <Calendar className="w-4 h-4 mr-2" />
                      {jadwal.hari_konseling}
                    </Badge>
                  </div>
                </div>

                <div className="p-6">
                  {/* Info Jadwal */}
                  <div className="space-y-4 mb-6">
                    <div className="flex items-center gap-3 bg-blue-50 p-3 rounded-xl">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                        <User className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-500 font-medium">Guru Pengampu</p>
                        <p className="font-bold text-gray-900 truncate">{jadwal.nama_guru}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 bg-indigo-50 p-3 rounded-xl">
                      <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Clock className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-500 font-medium">Jam Konseling</p>
                        <p className="font-bold text-gray-900 truncate">{jadwal.jam_konseling}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 bg-purple-50 p-3 rounded-xl">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-500 font-medium">Ruang</p>
                        <p className="font-bold text-gray-900 truncate">{jadwal.no_ruang}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onEdit(jadwal)}
                      className="flex-1 border-2 border-blue-300 hover:bg-blue-600 hover:text-white hover:border-blue-600 font-semibold transition-all duration-300"
                    >
                      <Pencil className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onDelete(jadwal.id)}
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
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}