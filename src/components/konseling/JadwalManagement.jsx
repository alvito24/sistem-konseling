import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Calendar } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import JadwalForm from "./JadwalForm";
import JadwalList from "./JadwalList";

export default function JadwalManagement() {
  const [showForm, setShowForm] = useState(false);
  const [editingJadwal, setEditingJadwal] = useState(null);
  const queryClient = useQueryClient();

  const { data: jadwalList, isLoading: isLoadingJadwal } = useQuery({
    queryKey: ['jadwal'],
    queryFn: () => base44.entities.JadwalKonseling.list('-created_date'),
    initialData: [],
  });

  const { data: allGuruList, isLoading: isLoadingGuru } = useQuery({
    queryKey: ['guru'],
    queryFn: () => base44.entities.Guru.list('nama'),
    initialData: [],
  });

  // Filter to only show Guru BK
  const guruBKList = allGuruList.filter(guru => guru.jabatan === "Guru BK");

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.JadwalKonseling.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jadwal'] });
      setShowForm(false);
      setEditingJadwal(null);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.JadwalKonseling.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jadwal'] });
      setShowForm(false);
      setEditingJadwal(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.JadwalKonseling.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jadwal'] });
    },
  });

  const handleSubmit = (data) => {
    if (editingJadwal) {
      updateMutation.mutate({ id: editingJadwal.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleEdit = (jadwal) => {
    setEditingJadwal(jadwal);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (confirm('Apakah Anda yakin ingin menghapus jadwal ini?')) {
      deleteMutation.mutate(id);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingJadwal(null);
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-sm overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-sky-400 via-gray-300 to-slate-400 border-b-4 border-sky-500">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <CardTitle className="text-2xl md:text-3xl font-bold text-white flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              Jadwal Konseling
            </CardTitle>
            <Button
              onClick={() => setShowForm(!showForm)}
              className="w-full sm:w-auto bg-white text-sky-700 hover:bg-sky-50 shadow-lg font-semibold transform hover:scale-105 transition-all duration-300"
            >
              <Plus className="w-5 h-5 mr-2" />
              Tambah Jadwal
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-6 md:p-8">
          <AnimatePresence>
            {showForm && (
              <JadwalForm
                jadwal={editingJadwal}
                guruList={guruBKList}
                isLoadingGuru={isLoadingGuru}
                onSubmit={handleSubmit}
                onCancel={handleCancel}
                isLoading={createMutation.isPending || updateMutation.isPending}
              />
            )}
          </AnimatePresence>

          <JadwalList
            jadwalList={jadwalList}
            isLoading={isLoadingJadwal}
            onEdit={handleEdit}
            onDelete={handleDelete}
            isDeleting={deleteMutation.isPending}
          />
        </CardContent>
      </Card>
    </div>
  );
}