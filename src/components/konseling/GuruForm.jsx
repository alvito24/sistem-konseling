import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Save, X } from "lucide-react";

export default function GuruForm({ guru, onSubmit, onCancel, isLoading }) {
  const [formData, setFormData] = useState(
    guru || {
      nama: "",
      no_telp: "",
      jabatan: "",
    }
  );

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="mb-6"
    >
      <Card className="border-2 border-blue-200 bg-blue-50/50">
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="nama" className="text-gray-700 font-medium">
                  Nama Guru <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="nama"
                  value={formData.nama}
                  onChange={(e) => handleChange("nama", e.target.value)}
                  placeholder="Masukkan nama lengkap"
                  required
                  className="bg-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="no_telp" className="text-gray-700 font-medium">
                  No. Telepon <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="no_telp"
                  value={formData.no_telp}
                  onChange={(e) => handleChange("no_telp", e.target.value)}
                  placeholder="Contoh: 081234567890"
                  required
                  className="bg-white"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="jabatan" className="text-gray-700 font-medium">
                  Jabatan <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.jabatan}
                  onValueChange={(value) => handleChange("jabatan", value)}
                  required
                >
                  <SelectTrigger className="bg-white">
                    <SelectValue placeholder="Pilih jabatan" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Guru BK">Guru BK</SelectItem>
                    <SelectItem value="Guru Wali Kelas">Guru Wali Kelas</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
                disabled={isLoading}
              >
                <X className="w-4 h-4 mr-2" />
                Batal
              </Button>
              <Button
                type="submit"
                disabled={isLoading}
                className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
              >
                <Save className="w-4 h-4 mr-2" />
                {isLoading ? "Menyimpan..." : guru ? "Update" : "Simpan"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}