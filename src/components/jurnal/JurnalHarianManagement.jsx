import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, BookText } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import JurnalHarianForm from "./JurnalHarianForm";
import JurnalHarianList from "./JurnalHarianList";

export default function JurnalHarianManagement() {
  const [showForm, setShowForm] = useState(false);
  const [editingJurnal, setEditingJurnal] = useState(null);
  const queryClient = useQueryClient();

  const { data: jurnalList, isLoading: isLoadingJurnal } = useQuery({
    queryKey: ['jurnal'],
    queryFn: () => base44.entities.JurnalHarian.list('-created_date'),
    initialData: [],
  });

  const { data: siswaList, isLoading: isLoadingSiswa } = useQuery({
    queryKey: ['siswa'],
    queryFn: () => base44.entities.Siswa.list('nama'),
    initialData: [],
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.JurnalHarian.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jurnal'] });
      setShowForm(false);
      setEditingJurnal(null);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.JurnalHarian.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jurnal'] });
      setShowForm(false);
      setEditingJurnal(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.JurnalHarian.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jurnal'] });
    },
  });

  const handleSubmit = (data) => {
    if (editingJurnal) {
      updateMutation.mutate({ id: editingJurnal.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleEdit = (jurnal) => {
    setEditingJurnal(jurnal);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (confirm('Apakah Anda yakin ingin menghapus jurnal ini?')) {
      deleteMutation.mutate(id);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingJurnal(null);
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-sm overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-sky-400 via-gray-300 to-slate-400 border-b-4 border-sky-500">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <CardTitle className="text-2xl md:text-3xl font-bold text-white flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <BookText className="w-6 h-6 text-white" />
              </div>
              Jurnal Harian
            </CardTitle>
            <Button
              onClick={() => setShowForm(!showForm)}
              className="w-full sm:w-auto bg-white text-sky-700 hover:bg-sky-50 shadow-lg font-semibold transform hover:scale-105 transition-all duration-300"
            >
              <Plus className="w-5 h-5 mr-2" />
              Tambah Jurnal
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-6 md:p-8">
          <AnimatePresence>
            {showForm && (
              <JurnalHarianForm
                jurnal={editingJurnal}
                siswaList={siswaList}
                isLoadingSiswa={isLoadingSiswa}
                onSubmit={handleSubmit}
                onCancel={handleCancel}
                isLoading={createMutation.isPending || updateMutation.isPending}
              />
            )}
          </AnimatePresence>

          <JurnalHarianList
            jurnalList={jurnalList}
            isLoading={isLoadingJurnal}
            onEdit={handleEdit}
            onDelete={handleDelete}
            isDeleting={deleteMutation.isPending}
          />
        </CardContent>
      </Card>
    </div>
  );
}