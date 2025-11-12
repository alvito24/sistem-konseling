import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import GuruForm from "./GuruForm";
import GuruList from "./GuruList";

export default function GuruManagement() {
  const [showForm, setShowForm] = useState(false);
  const [editingGuru, setEditingGuru] = useState(null);
  const queryClient = useQueryClient();

  const { data: guruList, isLoading } = useQuery({
    queryKey: ['guru'],
    queryFn: () => base44.entities.Guru.list('-created_date'),
    initialData: [],
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.Guru.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['guru'] });
      setShowForm(false);
      setEditingGuru(null);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.Guru.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['guru'] });
      setShowForm(false);
      setEditingGuru(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.Guru.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['guru'] });
    },
  });

  const handleSubmit = (data) => {
    if (editingGuru) {
      updateMutation.mutate({ id: editingGuru.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleEdit = (guru) => {
    setEditingGuru(guru);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (confirm('Apakah Anda yakin ingin menghapus data guru ini?')) {
      deleteMutation.mutate(id);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingGuru(null);
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
        <CardHeader className="border-b bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <CardTitle className="text-2xl font-bold text-gray-900">
              Data Guru
            </CardTitle>
            <Button
              onClick={() => setShowForm(!showForm)}
              className="w-full sm:w-auto bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 shadow-md"
            >
              <Plus className="w-4 h-4 mr-2" />
              Tambah Guru
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <AnimatePresence>
            {showForm && (
              <GuruForm
                guru={editingGuru}
                onSubmit={handleSubmit}
                onCancel={handleCancel}
                isLoading={createMutation.isPending || updateMutation.isPending}
              />
            )}
          </AnimatePresence>

          <GuruList
            guruList={guruList}
            isLoading={isLoading}
            onEdit={handleEdit}
            onDelete={handleDelete}
            isDeleting={deleteMutation.isPending}
          />
        </CardContent>
      </Card>
    </div>
  );
}