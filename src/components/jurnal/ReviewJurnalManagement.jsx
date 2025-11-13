import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { BookText, FileCheck, User, Calendar, Hash, Filter } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import ReviewJurnalForm from "./ReviewJurnalForm";

export default function ReviewJurnalManagement() {
  const [selectedJurnal, setSelectedJurnal] = useState(null);
  const [filterStatus, setFilterStatus] = useState("semua"); // semua, sudah_review, belum_review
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

  // Filter jurnal berdasarkan status review
  const filteredJurnalList = jurnalList.filter(jurnal => {
    if (filterStatus === "semua") return true;
    if (filterStatus === "sudah_review") return jurnal.rekomendasi_guru_bk && jurnal.rekomendasi_guru_bk.trim() !== "";
    if (filterStatus === "belum_review") return !jurnal.rekomendasi_guru_bk || jurnal.rekomendasi_guru_bk.trim() === "";
    return true;
  });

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

          {/* Filter Section */}
          {!selectedJurnal && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 bg-gradient-to-r from-sky-50 to-blue-50 rounded-xl p-6 border-2 border-sky-200"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-sky-400 rounded-lg flex items-center justify-center">
                  <Filter className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-800">Filter Status Review</h3>
              </div>
              <RadioGroup value={filterStatus} onValueChange={setFilterStatus}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center space-x-3 bg-white p-4 rounded-lg border-2 border-sky-200 hover:border-sky-400 transition-all duration-300 cursor-pointer">
                    <RadioGroupItem value="semua" id="semua" />
                    <Label htmlFor="semua" className="cursor-pointer font-semibold text-gray-700 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">📋</span>
                        <div>
                          <p className="font-bold">Semua Jurnal</p>
                          <p className="text-xs text-gray-500">
                            Tampilkan semua ({jurnalList.length})
                          </p>
                        </div>
                      </div>
                    </Label>
                  </div>

                  <div className="flex items-center space-x-3 bg-white p-4 rounded-lg border-2 border-green-200 hover:border-green-400 transition-all duration-300 cursor-pointer">
                    <RadioGroupItem value="sudah_review" id="sudah_review" />
                    <Label htmlFor="sudah_review" className="cursor-pointer font-semibold text-gray-700 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">✅</span>
                        <div>
                          <p className="font-bold">Sudah Direview</p>
                          <p className="text-xs text-gray-500">
                            Tampilkan yang sudah ({jurnalList.filter(j => j.rekomendasi_guru_bk && j.rekomendasi_guru_bk.trim() !== "").length})
                          </p>
                        </div>
                      </div>
                    </Label>
                  </div>

                  <div className="flex items-center space-x-3 bg-white p-4 rounded-lg border-2 border-amber-200 hover:border-amber-400 transition-all duration-300 cursor-pointer">
                    <RadioGroupItem value="belum_review" id="belum_review" />
                    <Label htmlFor="belum_review" className="cursor-pointer font-semibold text-gray-700 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">⏳</span>
                        <div>
                          <p className="font-bold">Belum Direview</p>
                          <p className="text-xs text-gray-500">
                            Tampilkan yang belum ({jurnalList.filter(j => !j.rekomendasi_guru_bk || j.rekomendasi_guru_bk.trim() === "").length})
                          </p>
                        </div>
                      </div>
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            </motion.div>
          )}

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
          ) : filteredJurnalList.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-sky-100 to-gray-200 rounded-full flex items-center justify-center">
                <BookText className="w-12 h-12 text-sky-500" />
              </div>
              <p className="text-gray-600 text-xl font-semibold mb-2">
                {filterStatus === "semua" && "Belum ada jurnal public"}
                {filterStatus === "sudah_review" && "Belum ada jurnal yang sudah direview"}
                {filterStatus === "belum_review" && "Semua jurnal sudah direview"}
              </p>
              <p className="text-gray-500">
                {filterStatus === "semua" && "Jurnal harian dengan jenis Public akan muncul di sini"}
                {filterStatus === "sudah_review" && "Jurnal yang sudah diberi rekomendasi akan muncul di sini"}
                {filterStatus === "belum_review" && "Jurnal yang belum diberi rekomendasi akan muncul di sini"}
              </p>
            </div>
          ) : (
            <div className="mt-8">
              {/* Result Count */}
              <div className="mb-4 flex items-center gap-2 text-gray-600">
                <span className="font-semibold text-lg">
                  Menampilkan {filteredJurnalList.length} dari {jurnalList.length} jurnal
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <AnimatePresence>
                  {filteredJurnalList.map((jurnal, index) => (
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