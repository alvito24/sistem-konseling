import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, MessageSquare } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import DiscussionForm from "./DiscussionForm";
import DiscussionList from "./DiscussionList";

export default function DiscussionManagement() {
  const [showForm, setShowForm] = useState(false);
  const [editingDiskusi, setEditingDiskusi] = useState(null);
  const queryClient = useQueryClient();

  const { data: diskusiList, isLoading: isLoadingDiskusi } = useQuery({
    queryKey: ['diskusi'],
    queryFn: () => base44.entities.Diskusi.list('-created_date'),
    initialData: [],
  });

  const { data: guruList, isLoading: isLoadingGuru } = useQuery({
    queryKey: ['guru'],
    queryFn: () => base44.entities.Guru.list('nama'),
    initialData: [],
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.Diskusi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['diskusi'] });
      setShowForm(false);
      setEditingDiskusi(null);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.Diskusi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['diskusi'] });
      setShowForm(false);
      setEditingDiskusi(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.Diskusi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['diskusi'] });
    },
  });

  const handleSubmit = (data) => {
    if (editingDiskusi) {
      updateMutation.mutate({ id: editingDiskusi.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleEdit = (diskusi) => {
    setEditingDiskusi(diskusi);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (confirm('Apakah Anda yakin ingin menghapus diskusi ini?')) {
      deleteMutation.mutate(id);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingDiskusi(null);
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-sm overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-sky-400 via-gray-300 to-slate-400 border-b-4 border-sky-500">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <CardTitle className="text-2xl md:text-3xl font-bold text-white flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-white" />
              </div>
              Kelola Diskusi
            </CardTitle>
            <Button
              onClick={() => setShowForm(!showForm)}
              className="w-full sm:w-auto bg-white text-sky-700 hover:bg-sky-50 shadow-lg font-semibold transform hover:scale-105 transition-all duration-300"
            >
              <Plus className="w-5 h-5 mr-2" />
              Tambah Diskusi
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-6 md:p-8">
          <AnimatePresence>
            {showForm && (
              <DiscussionForm
                diskusi={editingDiskusi}
                guruList={guruList}
                isLoadingGuru={isLoadingGuru}
                onSubmit={handleSubmit}
                onCancel={handleCancel}
                isLoading={createMutation.isPending || updateMutation.isPending}
              />
            )}
          </AnimatePresence>

          <DiscussionList
            diskusiList={diskusiList}
            isLoading={isLoadingDiskusi}
            onEdit={handleEdit}
            onDelete={handleDelete}
            isDeleting={deleteMutation.isPending}
          />
        </CardContent>
      </Card>
    </div>
  );
}