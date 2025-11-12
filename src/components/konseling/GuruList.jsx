import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Pencil, Trash2, Phone, User, Briefcase, Award } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function GuruList({ guruList, isLoading, onEdit, onDelete, isDeleting }) {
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

  if (!guruList || guruList.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center">
          <User className="w-12 h-12 text-blue-500" />
        </div>
        <p className="text-gray-600 text-xl font-semibold mb-2">Belum ada data guru</p>
        <p className="text-gray-500">Klik tombol "Tambah Guru" untuk menambahkan data</p>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {guruList.map((guru, index) => (
            <motion.div
              key={guru.id}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 border-blue-200 bg-white transform hover:-translate-y-2">
                {/* Header with gradient */}
                <div className="h-20 bg-gradient-to-r from-blue-500 to-indigo-600 relative">
                  <div className="absolute inset-0 bg-black/10"></div>
                </div>

                <div className="p-6 -mt-12 relative">
                  {/* Foto Guru */}
                  <div className="flex justify-center mb-4">
                    {guru.foto_url ? (
                      <img 
                        src={guru.foto_url} 
                        alt={guru.nama}
                        className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-xl ring-4 ring-blue-200"
                      />
                    ) : (
                      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center border-4 border-white shadow-xl ring-4 ring-blue-200">
                        <User className="w-12 h-12 text-white" />
                      </div>
                    )}
                  </div>

                  {/* Info Guru */}
                  <div className="text-center mb-4">
                    <h3 className="font-bold text-xl text-gray-900 mb-2">
                      {guru.nama}
                    </h3>
                    <Badge 
                      className={`${
                        guru.jabatan === "Guru BK" 
                          ? "bg-gradient-to-r from-purple-500 to-purple-600 text-white" 
                          : "bg-gradient-to-r from-blue-500 to-blue-600 text-white"
                      } border-0 text-sm py-1 px-3 shadow-md`}
                    >
                      <Award className="w-4 h-4 mr-1" />
                      {guru.jabatan}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-center gap-2 text-gray-600 mb-6 bg-blue-50 py-3 px-4 rounded-xl">
                    <Phone className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-medium">{guru.no_telp}</span>
                  </div>

                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onEdit(guru)}
                      className="flex-1 border-2 border-blue-300 hover:bg-blue-600 hover:text-white hover:border-blue-600 font-semibold transition-all duration-300"
                    >
                      <Pencil className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onDelete(guru.id)}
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