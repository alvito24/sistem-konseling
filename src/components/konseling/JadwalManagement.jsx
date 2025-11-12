import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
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

  const { data: guruList, isLoading: isLoadingGuru } = useQuery({
    queryKey: ['guru'],
    queryFn: () => base44.entities.Guru.list('nama'),
    initialData: [],
  });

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
      <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
        <CardHeader className="border-b bg-gradient-to-r from-purple-50 to-pink-50">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <CardTitle className="text-2xl font-bold text-gray-900">
              Jadwal Konseling
            </CardTitle>
            <Button
              onClick={() => setShowForm(!showForm)}
              className="w-full sm:w-auto bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 shadow-md"
            >
              <Plus className="w-4 h-4 mr-2" />
              Tambah Jadwal
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <AnimatePresence>
            {showForm && (
              <JadwalForm
                jadwal={editingJadwal}
                guruList={guruList}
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