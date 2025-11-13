import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Save, X, Users, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

const ROLE_OPTIONS = ["Admin", "Guru BK", "Guru Wali Kelas", "Siswa"];
const STATUS_OPTIONS = ["Aktif", "Non-Aktif"];

export default function UserForm({ user, guruList, siswaList, isLoadingGuru, isLoadingSiswa, onSubmit, onCancel, isLoading }) {
  const [formData, setFormData] = useState(
    user || {
      username: "",
      email: "",
      full_name: "",
      role_custom: "",
      status_akun: "Aktif",
      nik_nip_nis: "",
      nik_nip_guru: "",
      nis_siswa: "",
    }
  );
  const [errorMessage, setErrorMessage] = useState("");
  const [validating, setValidating] = useState(false);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleRoleChange = (role) => {
    setFormData((prev) => ({
      ...prev,
      role_custom: role,
      nik_nip_guru: "",
      nis_siswa: "",
      nik_nip_nis: "",
    }));
  };

  const handleGuruChange = (nikNip) => {
    const selectedGuru = guruList.find(g => g.nik_nip === nikNip);
    if (selectedGuru) {
      setFormData((prev) => ({
        ...prev,
        nik_nip_guru: selectedGuru.nik_nip,
        nik_nip_nis: selectedGuru.nik_nip,
        full_name: selectedGuru.nama,
      }));
    }
  };

  const handleSiswaChange = (nis) => {
    const selectedSiswa = siswaList.find(s => s.nis === nis);
    if (selectedSiswa) {
      setFormData((prev) => ({
        ...prev,
        nis_siswa: selectedSiswa.nis,
        nik_nip_nis: selectedSiswa.nis,
        full_name: selectedSiswa.nama,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setValidating(true);

    try {
      // Validation
      if (!formData.username || !formData.email || !formData.full_name || !formData.role_custom) {
        setErrorMessage("Harap lengkapi semua field yang wajib diisi.");
        setValidating(false);
        return;
      }

      // Validate role-specific fields
      if ((formData.role_custom === "Guru BK" || formData.role_custom === "Guru Wali Kelas") && !formData.nik_nip_guru) {
        setErrorMessage("Harap pilih guru untuk role ini.");
        setValidating(false);
        return;
      }

      if (formData.role_custom === "Siswa" && !formData.nis_siswa) {
        setErrorMessage("Harap pilih siswa untuk role ini.");
        setValidating(false);
        return;
      }

      // For Admin, require NIK/NIP manual input
      if (formData.role_custom === "Admin" && !formData.nik_nip_nis) {
        setErrorMessage("Harap masukkan NIK/NIP untuk Admin.");
        setValidating(false);
        return;
      }

      setValidating(false);
      onSubmit(formData);
    } catch (error) {
      setValidating(false);
      setErrorMessage("Terjadi kesalahan saat validasi data. Silakan coba lagi.");
    }
  };

  const showGuruSelect = formData.role_custom === "Guru BK" || formData.role_custom === "Guru Wali Kelas";
  const showSiswaSelect = formData.role_custom === "Siswa";
  const showAdminNikNip = formData.role_custom === "Admin";

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="mb-8"
    >
      <Card className="border-2 border-indigo-300 shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-200 via-purple-200 to-indigo-200 p-6 border-b-2 border-indigo-300">
          <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Users className="w-6 h-6" />
            {user ? "Edit User" : "Tambah User Baru"}
          </h3>
        </div>
        <CardContent className="p-6 md:p-8 bg-gradient-to-br from-white to-indigo-50/30">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Error Message */}
            {errorMessage && (
              <Alert variant="destructive" className="bg-red-50 border-2 border-red-300">
                <AlertCircle className="h-5 w-5" />
                <AlertDescription className="font-semibold">
                  {errorMessage}
                </AlertDescription>
              </Alert>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="username" className="text-gray-700 font-semibold text-base">
                  Username <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="username"
                  value={formData.username}
                  onChange={(e) => handleChange("username", e.target.value)}
                  placeholder="Masukkan username"
                  required
                  disabled={!!user}
                  className="bg-white border-2 border-indigo-200 focus:border-indigo-500 h-12 text-base"
                />
                {!!user && (
                  <p className="text-xs text-gray-500 italic">Username tidak dapat diubah</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-gray-700 font-semibold text-base">
                  Email <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  placeholder="email@example.com"
                  required
                  disabled={!!user}
                  className="bg-white border-2 border-indigo-200 focus:border-indigo-500 h-12 text-base"
                />
                {!!user && (
                  <p className="text-xs text-gray-500 italic">Email tidak dapat diubah</p>
                )}
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="role_custom" className="text-gray-700 font-semibold text-base">
                  Role User <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.role_custom}
                  onValueChange={handleRoleChange}
                  required
                >
                  <SelectTrigger className="bg-white border-2 border-indigo-200 focus:border-indigo-500 h-12 text-base">
                    <SelectValue placeholder="Pilih role user" />
                  </SelectTrigger>
                  <SelectContent>
                    {ROLE_OPTIONS.map((role) => (
                      <SelectItem key={role} value={role}>
                        {role}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Conditional Admin NIK/NIP Input */}
              {showAdminNikNip && (
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="nik_nip_admin" className="text-gray-700 font-semibold text-base">
                    NIK/NIP Admin <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="nik_nip_admin"
                    value={formData.nik_nip_nis}
                    onChange={(e) => handleChange("nik_nip_nis", e.target.value)}
                    placeholder="Masukkan NIK/NIP Admin"
                    required
                    className="bg-white border-2 border-indigo-200 focus:border-indigo-500 h-12 text-base"
                  />
                </div>
              )}

              {/* Conditional Guru Select */}
              {showGuruSelect && (
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="guru" className="text-gray-700 font-semibold text-base">
                    Pilih Guru <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={formData.nik_nip_guru}
                    onValueChange={handleGuruChange}
                    required
                    disabled={isLoadingGuru}
                  >
                    <SelectTrigger className="bg-white border-2 border-indigo-200 focus:border-indigo-500 h-12 text-base">
                      <SelectValue placeholder={isLoadingGuru ? "Memuat data guru..." : "Pilih guru"} />
                    </SelectTrigger>
                    <SelectContent>
                      {guruList
                        .filter(g => formData.role_custom === "Guru BK" ? g.jabatan === "Guru BK" : g.jabatan === "Guru Wali Kelas")
                        .map((guru) => (
                          <SelectItem key={guru.nik_nip} value={guru.nik_nip}>
                            {guru.nama} ({guru.nik_nip}) - {guru.jabatan}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Conditional Siswa Select */}
              {showSiswaSelect && (
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="siswa" className="text-gray-700 font-semibold text-base">
                    Pilih Siswa <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={formData.nis_siswa}
                    onValueChange={handleSiswaChange}
                    required
                    disabled={isLoadingSiswa}
                  >
                    <SelectTrigger className="bg-white border-2 border-indigo-200 focus:border-indigo-500 h-12 text-base">
                      <SelectValue placeholder={isLoadingSiswa ? "Memuat data siswa..." : "Pilih siswa"} />
                    </SelectTrigger>
                    <SelectContent>
                      {siswaList.map((siswa) => (
                        <SelectItem key={siswa.nis} value={siswa.nis}>
                          {siswa.nama} ({siswa.nis}) - {siswa.jurusan}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="full_name" className="text-gray-700 font-semibold text-base">
                  Nama Lengkap <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="full_name"
                  value={formData.full_name}
                  onChange={(e) => handleChange("full_name", e.target.value)}
                  placeholder="Masukkan nama lengkap"
                  required
                  disabled={showGuruSelect || showSiswaSelect}
                  className="bg-white border-2 border-indigo-200 focus:border-indigo-500 h-12 text-base"
                />
                {(showGuruSelect || showSiswaSelect) && (
                  <p className="text-xs text-gray-500 italic">Nama akan otomatis terisi setelah memilih guru/siswa</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="status_akun" className="text-gray-700 font-semibold text-base">
                  Status Akun <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.status_akun}
                  onValueChange={(value) => handleChange("status_akun", value)}
                  required
                >
                  <SelectTrigger className="bg-white border-2 border-indigo-200 focus:border-indigo-500 h-12 text-base">
                    <SelectValue placeholder="Pilih status" />
                  </SelectTrigger>
                  <SelectContent>
                    {STATUS_OPTIONS.map((status) => (
                      <SelectItem key={status} value={status}>
                        {status}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Info Box */}
            <Alert className="bg-blue-50 border-2 border-blue-300">
              <AlertCircle className="h-5 w-5 text-blue-600" />
              <AlertDescription className="text-blue-800 text-sm">
                <strong>Akses Modul Berdasarkan Role:</strong>
                <ul className="mt-2 space-y-1 text-xs">
                  <li><strong>Admin:</strong> Semua modul</li>
                  <li><strong>Guru BK:</strong> Dashboard, Jadwal, Review Jurnal, Bank & Browser Materi, Kelola & Forum Diskusi</li>
                  <li><strong>Guru Wali Kelas:</strong> Dashboard, Browser Materi, Kelola & Forum Diskusi</li>
                  <li><strong>Siswa:</strong> Booking Konseling, Jurnal Harian, Browser Materi, Forum Diskusi</li>
                </ul>
              </AlertDescription>
            </Alert>

            <div className="flex justify-end gap-4 pt-6 border-t-2 border-indigo-200">
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
                disabled={isLoading || validating}
                className="px-6 py-3 h-12 text-base font-semibold border-2 border-gray-300 hover:bg-gray-100"
              >
                <X className="w-5 h-5 mr-2" />
                Batal
              </Button>
              <Button
                type="submit"
                disabled={isLoading || validating}
                className="px-6 py-3 h-12 text-base font-semibold bg-gradient-to-r from-indigo-400 to-purple-400 hover:from-indigo-500 hover:to-purple-500 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                <Save className="w-5 h-5 mr-2" />
                {validating ? "Memvalidasi..." : isLoading ? "Menyimpan..." : user ? "Update User" : "Simpan User"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}