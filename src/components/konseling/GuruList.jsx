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
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-bold text-lg text-gray-900 flex items-center gap-2">
                        <User className="w-5 h-5 text-blue-500" />
                        {guru.nama}
                      </h3>
                    </div>
                    <Badge 
                      className={`${
                        guru.jabatan === "Guru BK" 
                          ? "bg-purple-100 text-purple-700 border-purple-300" 
                          : "bg-blue-100 text-blue-700 border-blue-300"
                      } border`}
                    >
                      <Briefcase className="w-3 h-3 mr-1" />
                      {guru.jabatan}
                    </Badge>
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