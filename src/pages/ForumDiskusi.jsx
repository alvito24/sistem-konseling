import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { MessageSquare, Search, User, Calendar, ChevronRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";

export default function ForumDiskusi() {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: diskusiList, isLoading } = useQuery({
    queryKey: ['forum-diskusi'],
    queryFn: () => base44.entities.Diskusi.list('-created_date'),
    initialData: [],
  });

  const { data: allComments } = useQuery({
    queryKey: ['all-comments'],
    queryFn: () => base44.entities.KomentarDiskusi.list('-created_date'),
    initialData: [],
  });

  // Filter hanya diskusi dengan status Aktif
  const activeDiskusiList = diskusiList.filter(diskusi => diskusi.status === "Aktif");

  // Filter diskusi berdasarkan search
  const filteredDiskusi = activeDiskusiList.filter(diskusi =>
    diskusi.judul.toLowerCase().includes(searchQuery.toLowerCase()) ||
    diskusi.deskripsi.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Hitung jumlah komentar per diskusi
  const getCommentCount = (idDiskusi) => {
    return allComments.filter(comment => comment.id_diskusi === idDiskusi).length;
  };

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto">
        <div className="space-y-4">
          {Array(5).fill(0).map((_, i) => (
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
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-400 to-blue-400 rounded-2xl flex items-center justify-center shadow-lg">
            <MessageSquare className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Forum Diskusi</h1>
            <p className="text-gray-600">Bergabung dalam diskusi dan berbagi pendapat</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Cari diskusi..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 h-14 text-base border-2 border-sky-200 focus:border-sky-500 bg-white"
          />
        </div>
      </div>

      {/* Discussion List */}
      {filteredDiskusi.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-sky-100 to-gray-200 rounded-full flex items-center justify-center">
            <MessageSquare className="w-12 h-12 text-sky-500" />
          </div>
          <p className="text-gray-600 text-xl font-semibold mb-2">
            {searchQuery ? "Tidak ada diskusi yang ditemukan" : "Belum ada diskusi aktif"}
          </p>
          <p className="text-gray-500">
            {searchQuery ? "Coba kata kunci lain" : "Diskusi aktif akan muncul di sini"}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredDiskusi.map((diskusi) => {
            const commentCount = getCommentCount(diskusi.id_diskusi);
            
            return (
              <Link
                key={diskusi.id}
                to={createPageUrl(`DetailDiskusi?id=${diskusi.id}`)}
                className="block group"
              >
                <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 border-sky-200 bg-white transform hover:-translate-y-1 cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        {/* Title */}
                        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-sky-600 transition-colors line-clamp-2">
                          {diskusi.judul}
                        </h3>

                        {/* Description */}
                        <p className="text-gray-600 mb-4 line-clamp-2 leading-relaxed">
                          {diskusi.deskripsi}
                        </p>

                        {/* Meta Info */}
                        <div className="flex flex-wrap items-center gap-4 text-sm">
                          <div className="flex items-center gap-2 text-gray-500">
                            <User className="w-4 h-4" />
                            <span className="font-medium">{diskusi.nama_guru}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-500">
                            <Calendar className="w-4 h-4" />
                            <span>{format(new Date(diskusi.created_date), 'dd MMM yyyy')}</span>
                          </div>
                          <Badge className="bg-indigo-100 text-indigo-800 border-indigo-300 flex items-center gap-1">
                            <MessageSquare className="w-3 h-3" />
                            {commentCount} Komentar
                          </Badge>
                        </div>
                      </div>

                      {/* Arrow Icon */}
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center group-hover:bg-sky-200 transition-colors">
                          <ChevronRight className="w-5 h-5 text-sky-600 group-hover:translate-x-1 transition-transform" />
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
  );
}