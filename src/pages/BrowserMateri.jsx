import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { FolderOpen, Search, FileText, Image, Video, Youtube, Eye, ChevronRight, TrendingUp } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";

const TIPE_ICONS = {
  PDF: FileText,
  Image: Image,
  Video: Video,
  YouTube: Youtube,
};

const TIPE_COLORS = {
  PDF: "bg-red-100 text-red-800 border-red-300",
  Image: "bg-blue-100 text-blue-800 border-blue-300",
  Video: "bg-purple-100 text-purple-800 border-purple-300",
  YouTube: "bg-red-100 text-red-800 border-red-300",
};

export default function BrowserMateri() {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: materiList, isLoading } = useQuery({
    queryKey: ['browser-materi'],
    queryFn: () => base44.entities.BankMateriKonseling.list('-created_date'),
    initialData: [],
  });

  // Filter materi berdasarkan search
  const filteredMateri = materiList.filter(materi =>
    materi.judul_materi.toLowerCase().includes(searchQuery.toLowerCase()) ||
    materi.deskripsi.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // 5 Materi Terpopuler (5 terbaru)
  const popularMateri = materiList.slice(0, 5);

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array(6).fill(0).map((_, i) => (
            <Card key={i} className="p-6">
              <Skeleton className="h-6 w-3/4 mb-3" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-2/3" />
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-cyan-400 rounded-2xl flex items-center justify-center shadow-lg">
            <FolderOpen className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Browser Materi Konseling</h1>
            <p className="text-gray-600">Jelajahi dan akses berbagai materi konseling yang tersedia</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Cari materi berdasarkan judul atau deskripsi..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 h-14 text-base border-2 border-teal-200 focus:border-teal-500 bg-white"
          />
        </div>
      </div>

      {/* Popular Section (5 Materi Terpopuler) */}
      {!searchQuery && popularMateri.length > 0 && (
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-6 h-6 text-orange-500" />
            <h2 className="text-2xl font-bold text-gray-900">🔥 Materi Terpopuler</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {popularMateri.map((materi, index) => {
              const TipeIcon = TIPE_ICONS[materi.tipe_file] || FileText;
              
              return (
                <Link
                  key={materi.id}
                  to={createPageUrl(`DetailMateri?id=${materi.id}`)}
                  className="block group"
                >
                  <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 border-orange-200 bg-gradient-to-br from-white to-orange-50/30 transform hover:-translate-y-2 cursor-pointer h-full">
                    <CardContent className="p-5">
                      {/* Badge Ranking */}
                      <div className="flex items-start justify-between mb-3">
                        <Badge className="bg-gradient-to-r from-orange-400 to-red-400 text-white font-bold text-lg px-3 py-1">
                          #{index + 1}
                        </Badge>
                        <div className="flex items-center gap-1">
                          <Badge className={`${TIPE_COLORS[materi.tipe_file]} flex items-center gap-1`}>
                            <TipeIcon className="w-3 h-3" />
                            {materi.tipe_file}
                          </Badge>
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className="text-base font-bold text-gray-900 mb-2 group-hover:text-teal-600 transition-colors line-clamp-2 min-h-[3rem]">
                        {materi.judul_materi}
                      </h3>

                      {/* Description */}
                      <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed mb-3 min-h-[2.5rem]">
                        {materi.deskripsi}
                      </p>

                      {/* View Button */}
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">
                          {format(new Date(materi.created_date), 'dd MMM yyyy')}
                        </span>
                        <div className="flex items-center gap-1 text-teal-600 font-semibold text-sm">
                          <Eye className="w-4 h-4" />
                          Lihat
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* All Materials Section */}
      <div>
        {!searchQuery && (
          <h2 className="text-2xl font-bold text-gray-900 mb-6">📚 Semua Materi</h2>
        )}
        
        {filteredMateri.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-teal-100 to-cyan-200 rounded-full flex items-center justify-center">
              <FolderOpen className="w-12 h-12 text-teal-500" />
            </div>
            <p className="text-gray-600 text-xl font-semibold mb-2">
              {searchQuery ? "Tidak ada materi yang ditemukan" : "Belum ada materi tersedia"}
            </p>
            <p className="text-gray-500">
              {searchQuery ? "Coba kata kunci lain" : "Materi konseling akan muncul di sini"}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMateri.map((materi) => {
              const TipeIcon = TIPE_ICONS[materi.tipe_file] || FileText;
              
              return (
                <Link
                  key={materi.id}
                  to={createPageUrl(`DetailMateri?id=${materi.id}`)}
                  className="block group"
                >
                  <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 border-teal-200 bg-white transform hover:-translate-y-1 cursor-pointer h-full">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          {/* Type Badge */}
                          <div className="mb-3">
                            <Badge className={`${TIPE_COLORS[materi.tipe_file]} flex items-center gap-1 w-fit`}>
                              <TipeIcon className="w-3 h-3" />
                              {materi.tipe_file}
                            </Badge>
                          </div>

                          {/* Preview Image for Image type */}
                          {materi.tipe_file === "Image" && materi.file_url && (
                            <div className="mb-3 rounded-lg overflow-hidden border-2 border-gray-200">
                              <img 
                                src={materi.file_url} 
                                alt={materi.judul_materi}
                                className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                          )}

                          {/* YouTube Thumbnail */}
                          {materi.tipe_file === "YouTube" && materi.file_url && (
                            <div className="mb-3 rounded-lg overflow-hidden border-2 border-red-200 bg-gradient-to-br from-red-50 to-red-100 p-4">
                              <Youtube className="w-16 h-16 mx-auto text-red-600" />
                            </div>
                          )}

                          {/* Title */}
                          <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-teal-600 transition-colors line-clamp-2">
                            {materi.judul_materi}
                          </h3>

                          {/* Description */}
                          <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed text-sm">
                            {materi.deskripsi}
                          </p>

                          {/* Meta Info */}
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-500">
                              {format(new Date(materi.created_date), 'dd MMM yyyy')}
                            </span>
                            <div className="flex items-center gap-2 text-teal-600 font-semibold">
                              <Eye className="w-4 h-4" />
                              Lihat Detail
                            </div>
                          </div>
                        </div>

                        {/* Arrow Icon */}
                        <div className="flex-shrink-0">
                          <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center group-hover:bg-teal-200 transition-colors">
                            <ChevronRight className="w-5 h-5 text-teal-600 group-hover:translate-x-1 transition-transform" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* Summary Stats */}
      {!searchQuery && materiList.length > 0 && (
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-teal-100 to-cyan-100 px-6 py-3 rounded-full border-2 border-teal-300">
            <FolderOpen className="w-5 h-5 text-teal-600" />
            <span className="font-bold text-gray-900">
              Total {materiList.length} Materi Tersedia
            </span>
          </div>
        </div>
      )}
    </div>
  );
}