import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Pencil, Trash2, Calendar, Clock, MapPin, User } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const HARI_COLORS = {
  "Senin": "bg-blue-100 text-blue-700 border-blue-300",
  "Selasa": "bg-green-100 text-green-700 border-green-300",
  "Rabu": "bg-yellow-100 text-yellow-700 border-yellow-300",
  "Kamis": "bg-purple-100 text-purple-700 border-purple-300",
  "Jumat": "bg-pink-100 text-pink-700 border-pink-300",
  "Sabtu": "bg-orange-100 text-orange-700 border-orange-300",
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
      <div className="text-center py-12">
        <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-500 text-lg">Belum ada jadwal konseling</p>
        <p className="text-gray-400 text-sm mt-2">Klik tombol "Tambah Jadwal" untuk menambahkan jadwal</p>
      </div>
    );
  }

  return (
    <div className="mt-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence>
          {jadwalList.map((jadwal) => (
            <motion.div
              key={jadwal.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
            >
              <Card className="p-5 hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-purple-500 bg-white">
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <Badge 
                      className={`${HARI_COLORS[jadwal.hari_konseling]} border font-semibold`}
                    >
                      <Calendar className="w-3 h-3 mr-1" />
                      {jadwal.hari_konseling}
                    </Badge>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-gray-700">
                      <User className="w-4 h-4 text-purple-500" />
                      <span className="font-semibold text-sm">{jadwal.nama_guru}</span>
                    </div>

                    <div className="flex items-center gap-2 text-gray-600">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="text-sm">{jadwal.jam_konseling}</span>
                    </div>

                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span className="text-sm">{jadwal.no_ruang}</span>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-3 border-t">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onEdit(jadwal)}
                      className="flex-1 hover:bg-purple-50 hover:text-purple-600 hover:border-purple-300"
                    >
                      <Pencil className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onDelete(jadwal.id)}
                      disabled={isDeleting}
                      className="flex-1 hover:bg-red-50 hover:text-red-600 hover:border-red-300"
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