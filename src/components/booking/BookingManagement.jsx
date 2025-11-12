import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, BookOpen } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import BookingForm from "./BookingForm";
import BookingList from "./BookingList";

export default function BookingManagement() {
  const [showForm, setShowForm] = useState(false);
  const [editingBooking, setEditingBooking] = useState(null);
  const queryClient = useQueryClient();

  // Fetch booking list
  const { data: bookingList, isLoading: isLoadingBooking } = useQuery({
    queryKey: ['booking'],
    queryFn: () => base44.entities.BookingKonseling.list('-created_date'),
    initialData: [],
  });

  // Fetch all jadwal konseling
  const { data: allJadwalList, isLoading: isLoadingJadwal } = useQuery({
    queryKey: ['jadwal'],
    queryFn: () => base44.entities.JadwalKonseling.list('hari_konseling'),
    initialData: [],
  });

  // Fetch all siswa
  const { data: siswaList, isLoading: isLoadingSiswa } = useQuery({
    queryKey: ['siswa'],
    queryFn: () => base44.entities.Siswa.list('nama'),
    initialData: [],
  });

  // Filter jadwal yang belum dibooking (status_masalah == null)
  // Cek jadwal yang sudah dibooking dengan status selain "Batal"
  const bookedJadwalIds = bookingList
    .filter(booking => booking.status_masalah !== "Batal")
    .map(booking => booking.id_jadwal_konseling);
  
  const availableJadwalList = allJadwalList.filter(
    jadwal => !bookedJadwalIds.includes(jadwal.id)
  );

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.BookingKonseling.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['booking'] });
      setShowForm(false);
      setEditingBooking(null);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.BookingKonseling.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['booking'] });
      setShowForm(false);
      setEditingBooking(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.BookingKonseling.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['booking'] });
    },
  });

  const handleSubmit = (data) => {
    if (editingBooking) {
      updateMutation.mutate({ id: editingBooking.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleEdit = (booking) => {
    setEditingBooking(booking);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (confirm('Apakah Anda yakin ingin menghapus booking ini?')) {
      deleteMutation.mutate(id);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingBooking(null);
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-sm overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-sky-400 via-gray-300 to-slate-400 border-b-4 border-sky-500">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <CardTitle className="text-2xl md:text-3xl font-bold text-white flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              Booking Konseling
            </CardTitle>
            <Button
              onClick={() => setShowForm(!showForm)}
              disabled={availableJadwalList.length === 0 && !editingBooking}
              className="w-full sm:w-auto bg-white text-sky-700 hover:bg-sky-50 shadow-lg font-semibold transform hover:scale-105 transition-all duration-300 disabled:opacity-50"
            >
              <Plus className="w-5 h-5 mr-2" />
              Booking Konseling
            </Button>
          </div>
          {availableJadwalList.length === 0 && !showForm && (
            <p className="text-sm text-sky-50 mt-2">
              Semua jadwal konseling sudah dibooking. Tidak ada jadwal yang tersedia saat ini.
            </p>
          )}
        </CardHeader>
        <CardContent className="p-6 md:p-8">
          <AnimatePresence>
            {showForm && (
              <BookingForm
                booking={editingBooking}
                jadwalList={availableJadwalList}
                isLoadingJadwal={isLoadingJadwal}
                siswaList={siswaList}
                isLoadingSiswa={isLoadingSiswa}
                onSubmit={handleSubmit}
                onCancel={handleCancel}
                isLoading={createMutation.isPending || updateMutation.isPending}
              />
            )}
          </AnimatePresence>

          <BookingList
            bookingList={bookingList}
            isLoading={isLoadingBooking}
            onEdit={handleEdit}
            onDelete={handleDelete}
            isDeleting={deleteMutation.isPending}
          />
        </CardContent>
      </Card>
    </div>
  );
}