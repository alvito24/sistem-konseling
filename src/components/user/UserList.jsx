import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Pencil, User, Mail, Calendar, Shield, Hash } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";

const ROLE_COLORS = {
  "Admin": "bg-red-100 text-red-800 border-red-300",
  "Guru BK": "bg-blue-100 text-blue-800 border-blue-300",
  "Guru Wali Kelas": "bg-purple-100 text-purple-800 border-purple-300",
  "Siswa": "bg-green-100 text-green-800 border-green-300"
};

const STATUS_COLORS = {
  "Aktif": "bg-green-100 text-green-800 border-green-300",
  "Non-Aktif": "bg-red-100 text-red-800 border-red-300"
};

const ROLE_ICONS = {
  "Admin": "👑",
  "Guru BK": "👨‍🏫",
  "Guru Wali Kelas": "👩‍🏫",
  "Siswa": "🎓"
};

export default function UserList({ userList, isLoading, onEdit, isUpdating }) {
  if (isLoading) {
    return (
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
    );
  }

  if (!userList || userList.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-indigo-100 to-purple-200 rounded-full flex items-center justify-center">
          <User className="w-12 h-12 text-indigo-500" />
        </div>
        <p className="text-gray-600 text-xl font-semibold mb-2">Belum ada user</p>
        <p className="text-gray-500">Klik tombol "Tambah User" untuk menambahkan user baru</p>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnimatePresence>
          {userList.map((user, index) => {
            return (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 border-indigo-200 bg-white transform hover:-translate-y-2">
                  {/* Header */}
                  <div className="bg-gradient-to-r from-indigo-400 to-purple-400 p-4 border-b-2 border-indigo-300">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center">
                          <User className="w-5 h-5 text-indigo-600" />
                        </div>
                        <div>
                          <p className="text-white font-bold flex items-center gap-2">
                            {user.username || user.email}
                          </p>
                          <p className="text-indigo-50 text-xs flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {format(new Date(user.created_date), 'dd MMM yyyy, HH:mm')}
                          </p>
                        </div>
                      </div>
                      <Badge className={`${STATUS_COLORS[user.status_akun || "Aktif"]} border-2 font-bold`}>
                        {user.status_akun || "Aktif"}
                      </Badge>
                    </div>
                  </div>

                  <div className="p-5">
                    {/* Role Badge */}
                    <div className="flex items-center gap-2 mb-4">
                      <Badge className={`${ROLE_COLORS[user.role_custom || "Siswa"]} border-2 font-bold text-base px-4 py-1`}>
                        {ROLE_ICONS[user.role_custom || "Siswa"]} {user.role_custom || "Siswa"}
                      </Badge>
                    </div>

                    {/* User Info */}
                    <div className="space-y-3 mb-4">
                      <div className="flex items-start gap-3 bg-gradient-to-r from-indigo-50 to-purple-50 p-3 rounded-lg border border-indigo-200">
                        <Shield className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-gray-500 font-medium">Nama Lengkap</p>
                          <p className="font-bold text-gray-900">{user.full_name}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 bg-gradient-to-r from-sky-50 to-blue-50 p-3 rounded-lg border border-sky-200">
                        <Mail className="w-5 h-5 text-sky-600 flex-shrink-0 mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-gray-500 font-medium">Email</p>
                          <p className="font-semibold text-gray-900 truncate">{user.email}</p>
                        </div>
                      </div>

                      {/* Conditional display for Guru/Siswa info */}
                      {user.nik_nip_guru && (
                        <div className="flex items-start gap-3 bg-gradient-to-r from-blue-50 to-indigo-50 p-3 rounded-lg border border-blue-200">
                          <Hash className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs text-gray-500 font-medium">NIK/NIP Guru</p>
                            <p className="font-semibold text-gray-900">{user.nik_nip_guru}</p>
                          </div>
                        </div>
                      )}

                      {user.nis_siswa && (
                        <div className="flex items-start gap-3 bg-gradient-to-r from-green-50 to-emerald-50 p-3 rounded-lg border border-green-200">
                          <Hash className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs text-gray-500 font-medium">NIS Siswa</p>
                            <p className="font-semibold text-gray-900">{user.nis_siswa}</p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 mt-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onEdit(user)}
                        disabled={isUpdating}
                        className="flex-1 border-2 border-indigo-300 hover:bg-indigo-400 hover:text-white hover:border-indigo-400 font-semibold transition-all duration-300"
                      >
                        <Pencil className="w-4 h-4 mr-2" />
                        Edit
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}