import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Pencil, Trash2, Phone, User, Briefcase } from "lucide-react";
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
      <div className="text-center py-12">
        <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-500 text-lg">Belum ada data guru</p>
        <p className="text-gray-400 text-sm mt-2">Klik tombol "Tambah Guru" untuk menambahkan data</p>
      </div>
    );
  }

  return (
    <div className="mt-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence>
          {guruList.map((guru) => (
            <motion.div
              key={guru.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
            >
              <Card className="p-5 hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-blue-500 bg-white">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    {/* Foto Guru */}
                    <div className="flex-shrink-0">
                      {guru.foto_url ? (
                        <img 
                          src={guru.foto_url} 
                          alt={guru.nama}
                          className="w-16 h-16 rounded-full object-cover border-2 border-blue-200 shadow-md"
                        />
                      ) : (
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center border-2 border-blue-200">
                          <User className="w-8 h-8 text-blue-600" />
                        </div>
                      )}
                    </div>

                    {/* Info Guru */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-lg text-gray-900 truncate">
                        {guru.nama}
                      </h3>
                      <Badge 
                        className={`${
                          guru.jabatan === "Guru BK" 
                            ? "bg-purple-100 text-purple-700 border-purple-300" 
                            : "bg-blue-100 text-blue-700 border-blue-300"
                        } border text-xs mt-1`}
                      >
                        <Briefcase className="w-3 h-3 mr-1" />
                        {guru.jabatan}
                      </Badge>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-gray-600">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <span className="text-sm">{guru.no_telp}</span>
                  </div>

                  <div className="flex gap-2 pt-3 border-t">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onEdit(guru)}
                      className="flex-1 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300"
                    >
                      <Pencil className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onDelete(guru.id)}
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