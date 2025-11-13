import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Users, Shield } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import UserForm from "./UserForm";
import UserList from "./UserList";

export default function UserManagement() {
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const queryClient = useQueryClient();

  // Get current user
  React.useEffect(() => {
    base44.auth.me().then(user => {
      setCurrentUser(user);
    }).catch(() => {
      setCurrentUser(null);
    });
  }, []);

  const { data: userList, isLoading } = useQuery({
    queryKey: ['users'],
    queryFn: () => base44.entities.User.list('-created_date'),
    initialData: [],
  });

  const { data: guruList, isLoading: isLoadingGuru } = useQuery({
    queryKey: ['guru'],
    queryFn: () => base44.entities.Guru.list('nama'),
    initialData: [],
  });

  const { data: siswaList, isLoading: isLoadingSiswa } = useQuery({
    queryKey: ['siswa'],
    queryFn: () => base44.entities.Siswa.list('nama'),
    initialData: [],
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.User.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      setShowForm(false);
      setEditingUser(null);
    },
  });

  const handleSubmit = (data) => {
    if (editingUser) {
      updateMutation.mutate({ id: editingUser.id, data });
    }
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingUser(null);
  };

  // Check if current user is Admin
  const isAdmin = currentUser?.role_custom === "Admin" || currentUser?.role === "admin";

  if (!isAdmin) {
    return (
      <div className="space-y-6">
        <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-sm overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-red-400 via-red-300 to-red-400 border-b-4 border-red-500">
            <CardTitle className="text-2xl md:text-3xl font-bold text-white flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              Akses Ditolak
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <Alert variant="destructive" className="bg-red-50 border-2 border-red-300">
              <AlertCircle className="h-5 w-5" />
              <AlertDescription className="font-semibold">
                Anda tidak memiliki hak akses untuk mengelola user. Hanya Admin yang dapat mengakses halaman ini.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-sm overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-indigo-400 via-purple-300 to-indigo-400 border-b-4 border-indigo-500">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <CardTitle className="text-2xl md:text-3xl font-bold text-white flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              Kelola User
            </CardTitle>
            <Button
              onClick={() => setShowForm(!showForm)}
              className="w-full sm:w-auto bg-white text-indigo-700 hover:bg-indigo-50 shadow-lg font-semibold transform hover:scale-105 transition-all duration-300"
            >
              <Plus className="w-5 h-5 mr-2" />
              Tambah User
            </Button>
          </div>
          <p className="text-indigo-50 mt-2">
            Kelola akun user dan atur hak aksesnya
          </p>
        </CardHeader>
        <CardContent className="p-6 md:p-8">
          <AnimatePresence>
            {showForm && (
              <UserForm
                user={editingUser}
                guruList={guruList}
                siswaList={siswaList}
                isLoadingGuru={isLoadingGuru}
                isLoadingSiswa={isLoadingSiswa}
                onSubmit={handleSubmit}
                onCancel={handleCancel}
                isLoading={updateMutation.isPending}
              />
            )}
          </AnimatePresence>

          <UserList
            userList={userList}
            isLoading={isLoading}
            onEdit={handleEdit}
            isUpdating={updateMutation.isPending}
          />
        </CardContent>
      </Card>
    </div>
  );
}