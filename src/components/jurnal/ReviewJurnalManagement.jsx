import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookText, FileCheck, User, Calendar, Hash } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import ReviewJurnalForm from "./ReviewJurnalForm";

export default function ReviewJurnalManagement() {
  const [selectedJurnal, setSelectedJurnal] = useState(null);
  const queryClient = useQueryClient();

  const { data: jurnalList, isLoading } = useQuery({
    queryKey: ['jurnal-public'],
    queryFn: () => base44.entities.JurnalHarian.filter({ jenis: "Public" }, '-created_date'),
    initialData: [],
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.JurnalHarian.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jurnal-public'] });
      queryClient.invalidateQueries({ queryKey: ['jurnal'] });
      setSelectedJurnal(null);
    },
  });

  const handleSubmit = (data) => {
    if (selectedJurnal) {
      updateMutation.mutate({ id: selectedJurnal.id, data });
    }
  };

  const handleCancel = () => {
    setSelectedJurnal(null);
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-sm overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-sky-400 via-gray-300 to-slate-400 border-b-4 border-sky-500">
          <CardTitle className="text-2xl md:text-3xl font-bold text-white flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <FileCheck className="w-6 h-6 text-white" />
            </div>
            Review Jurnal Harian
          </CardTitle>
          <p className="text-sky-50 mt-2">
            Review dan berikan rekomendasi untuk jurnal harian siswa yang bersifat public
          </p>
        </CardHeader>
        <CardContent className="p-6 md:p-8">
          <AnimatePresence>
            {selectedJurnal && (
              <ReviewJurnalForm
                jurnal={selectedJurnal}
                onSubmit={handleSubmit}
                onCancel={handleCancel}
                isLoading={updateMutation.isPending}
              />
            )}
          </AnimatePresence>

          {/* List Jurnal Public */}
          {isLoading ? (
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
          ) : jurnalList.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-sky-100 to-gray-200 rounded-full flex items-center justify-center">
                <BookText className="w-12 h-12 text-sky-500" />
              </div>
              <p className="text-gray-600 text-xl font-semibold mb-2">Belum ada jurnal public</p>
              <p className="text-gray-500">Jurnal harian dengan jenis Public akan muncul di sini</p>
            </div>
          ) : (
            <div className="mt-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <AnimatePresence>
                  {jurnalList.map((jurnal, index) => (
                    <motion.div
                      key={jurnal.id}
                      initial={{ opacity: 0, scale: 0.9, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9, y: -20 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                    >
                      <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 border-sky-200 bg-white transform hover:-translate-y-2">
                        {/* Header */}
                        <div className="bg-gradient-to-r from-emerald-400 to-teal-400 p-4 border-b-2 border-emerald-300">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center">
                                <BookText className="w-5 h-5 text-emerald-600" />
                              </div>
                              <div>
                                <p className="text-white font-bold flex items-center gap-2">
                                  <Hash className="w-4 h-4" />
                                  {jurnal.no_jurnal}
                                </p>
                                <p className="text-emerald-50 text-xs flex items-center gap-1">
                                  <Calendar className="w-3 h-3" />
                                  {format(new Date(jurnal.created_date), 'dd MMM yyyy, HH:mm')}
                                </p>
                              </div>
                            </div>
                            <Badge className="bg-green-100 text-green-800 border-2 border-green-300 font-bold">
                              🌐 Public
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

                          {/* Status Rekomendasi */}
                          {jurnal.rekomendasi_guru_bk ? (
                            <div className="mb-4 bg-green-50 border-2 border-green-200 rounded-lg p-3">
                              <p className="text-sm font-semibold text-green-700 flex items-center gap-2">
                                <FileCheck className="w-4 h-4" />
                                Sudah direview
                              </p>
                            </div>
                          ) : (
                            <div className="mb-4 bg-amber-50 border-2 border-amber-200 rounded-lg p-3">
                              <p className="text-sm font-semibold text-amber-700 flex items-center gap-2">
                                <FileCheck className="w-4 h-4" />
                                Menunggu review
                              </p>
                            </div>
                          )}

                          {/* Action Button */}
                          <Button
                            onClick={() => setSelectedJurnal(jurnal)}
                            className="w-full bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-500 hover:to-teal-500 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                          >
                            <FileCheck className="w-5 h-5 mr-2" />
                            {jurnal.rekomendasi_guru_bk ? "Edit Review" : "Berikan Review"}
                          </Button>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}