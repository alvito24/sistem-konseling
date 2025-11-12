import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Pencil, Trash2, Calendar, Clock, MapPin, User, FileText, CheckCircle, GraduationCap } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";

const KATEGORI_COLORS = {
  "Akademik": "bg-blue-100 text-blue-800",
  "Keluarga": "bg-green-100 text-green-800",
  "Percintaan": "bg-pink-100 text-pink-800",
  "Pribadi": "bg-purple-100 text-purple-800",
  "Perundungan": "bg-red-100 text-red-800",
  "Lainnya": "bg-gray-100 text-gray-800"
};

const STATUS_COLORS = {
  "On Progres": "bg-yellow-100 text-yellow-800 border-yellow-300",
  "Selesai": "bg-green-100 text-green-800 border-green-300",
  "Pending": "bg-orange-100 text-orange-800 border-orange-300",
  "Batal": "bg-red-100 text-red-800 border-red-300"
};

export default function BookingList({ bookingList, isLoading, onEdit, onDelete, isDeleting }) {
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

  if (!bookingList || bookingList.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-sky-100 to-gray-200 rounded-full flex items-center justify-center">
          <Calendar className="w-12 h-12 text-sky-500" />
        </div>
        <p className="text-gray-600 text-xl font-semibold mb-2">Belum ada booking konseling</p>
        <p className="text-gray-500">Klik tombol "Booking Konseling" untuk membuat booking baru</p>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnimatePresence>
          {bookingList.map((booking, index) => (
            <motion.div
              key={booking.id}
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
                        <GraduationCap className="w-5 h-5 text-sky-600" />
                      </div>
                      <div>
                        <p className="text-white font-bold">{booking.nama_siswa}</p>
                        <p className="text-sky-50 text-xs">NIS: {booking.nis}</p>
                      </div>
                    </div>
                    <Badge className={`${STATUS_COLORS[booking.status_masalah]} border-2 font-bold`}>
                      {booking.status_masalah}
                    </Badge>
                  </div>
                </div>

                <div className="p-5">
                  {/* Info Jadwal */}
                  <div className="space-y-3 mb-4 pb-4 border-b-2 border-sky-100">
                    <div className="flex items-center gap-2 text-gray-700">
                      <Calendar className="w-4 h-4 text-sky-600 flex-shrink-0" />
                      <span className="text-sm font-semibold">
                        {format(new Date(booking.tgl_konseling), 'dd MMMM yyyy')} - {booking.hari_konseling}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <Clock className="w-4 h-4 text-gray-600 flex-shrink-0" />
                      <span className="text-sm">{booking.jam_konseling}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <MapPin className="w-4 h-4 text-slate-600 flex-shrink-0" />
                      <span className="text-sm">{booking.no_ruang}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <User className="w-4 h-4 text-sky-600 flex-shrink-0" />
                      <span className="text-sm font-semibold">{booking.nama_guru}</span>
                    </div>
                  </div>

                  {/* Kategori */}
                  <div className="mb-4">
                    <Badge className={`${KATEGORI_COLORS[booking.kategori_permasalahan]} text-sm py-1 px-3`}>
                      {booking.kategori_permasalahan}
                    </Badge>
                  </div>

                  {/* Deskripsi Masalah */}
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-gray-500 mb-1">Deskripsi Masalah:</p>
                    <p className="text-sm text-gray-700 line-clamp-3 bg-gray-50 p-3 rounded-lg">
                      {booking.deskripsi_masalah}
                    </p>
                  </div>

                  {/* Solusi */}
                  {booking.solusi && (
                    <div className="mb-4">
                      <p className="text-xs font-semibold text-gray-500 mb-1 flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" />
                        Solusi:
                      </p>
                      <p className="text-sm text-gray-700 line-clamp-3 bg-green-50 p-3 rounded-lg border border-green-200">
                        {booking.solusi}
                      </p>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-3 mt-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onEdit(booking)}
                      className="flex-1 border-2 border-sky-300 hover:bg-sky-400 hover:text-white hover:border-sky-400 font-semibold transition-all duration-300"
                    >
                      <Pencil className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onDelete(booking.id)}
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