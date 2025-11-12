import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Pencil, Trash2, MessageSquare, User, Calendar, Hash } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";

const STATUS_COLORS = {
  "Aktif": "bg-green-100 text-green-800 border-green-300",
  "Tidak Aktif": "bg-red-100 text-red-800 border-red-300"
};

export default function DiscussionList({ diskusiList, isLoading, onEdit, onDelete, isDeleting }) {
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

  if (!diskusiList || diskusiList.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-sky-100 to-gray-200 rounded-full flex items-center justify-center">
          <MessageSquare className="w-12 h-12 text-sky-500" />
        </div>
        <p className="text-gray-600 text-xl font-semibold mb-2">Belum ada diskusi</p>
        <p className="text-gray-500">Klik tombol "Tambah Diskusi" untuk menambahkan diskusi baru</p>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnimatePresence>
          {diskusiList.map((diskusi, index) => {
            return (
              <motion.div
                key={diskusi.id}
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
                          <MessageSquare className="w-5 h-5 text-sky-600" />
                        </div>
                        <div>
                          <p className="text-white font-bold flex items-center gap-2">
                            <Hash className="w-4 h-4" />
                            {diskusi.id_diskusi}
                          </p>
                          <p className="text-sky-50 text-xs flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {format(new Date(diskusi.created_date), 'dd MMM yyyy, HH:mm')}
                          </p>
                        </div>
                      </div>
                      <Badge className={`${STATUS_COLORS[diskusi.status]} border-2 font-bold`}>
                        {diskusi.status}
                      </Badge>
                    </div>
                  </div>

                  <div className="p-5">
                    {/* Teacher Info */}
                    <div className="flex items-center gap-3 bg-gradient-to-r from-sky-50 to-blue-50 p-4 rounded-xl mb-4 border-2 border-sky-200">
                      <div className="w-10 h-10 bg-sky-300 rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-500 font-medium">Guru</p>
                        <p className="font-bold text-gray-900 truncate">{diskusi.nama_guru}</p>
                        <p className="text-sm text-gray-600">NIK/NIP: {diskusi.nik_nip}</p>
                      </div>
                    </div>

                    {/* Judul Diskusi */}
                    <div className="mb-4 pb-4 border-b-2 border-sky-100">
                      <p className="text-xs font-semibold text-gray-500 mb-2">Judul:</p>
                      <h4 className="font-bold text-lg text-gray-900 leading-tight">{diskusi.judul}</h4>
                    </div>

                    {/* Deskripsi */}
                    <div className="mb-4">
                      <p className="text-xs font-semibold text-gray-500 mb-2">Deskripsi:</p>
                      <p className="text-sm text-gray-700 bg-gray-50 p-4 rounded-lg leading-relaxed">
                        {diskusi.deskripsi}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 mt-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onEdit(diskusi)}
                        className="flex-1 border-2 border-sky-300 hover:bg-sky-400 hover:text-white hover:border-sky-400 font-semibold transition-all duration-300"
                      >
                        <Pencil className="w-4 h-4 mr-2" />
                        Edit
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onDelete(diskusi.id)}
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