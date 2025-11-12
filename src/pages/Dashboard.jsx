import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Users,
  GraduationCap,
  Calendar,
  BookOpen,
  BookText,
  FolderOpen,
  MessageSquare,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowRight
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

export default function Dashboard() {
  // Fetch all data
  const { data: siswaList, isLoading: loadingSiswa } = useQuery({
    queryKey: ['siswa'],
    queryFn: () => base44.entities.Siswa.list(),
    initialData: [],
  });

  const { data: guruList, isLoading: loadingGuru } = useQuery({
    queryKey: ['guru'],
    queryFn: () => base44.entities.Guru.list(),
    initialData: [],
  });

  const { data: jadwalList, isLoading: loadingJadwal } = useQuery({
    queryKey: ['jadwal'],
    queryFn: () => base44.entities.JadwalKonseling.list(),
    initialData: [],
  });

  const { data: bookingList, isLoading: loadingBooking } = useQuery({
    queryKey: ['booking'],
    queryFn: () => base44.entities.BookingKonseling.list(),
    initialData: [],
  });

  const { data: jurnalList, isLoading: loadingJurnal } = useQuery({
    queryKey: ['jurnal'],
    queryFn: () => base44.entities.JurnalHarian.list(),
    initialData: [],
  });

  const { data: materiList, isLoading: loadingMateri } = useQuery({
    queryKey: ['materi'],
    queryFn: () => base44.entities.BankMateriKonseling.list(),
    initialData: [],
  });

  const { data: diskusiList, isLoading: loadingDiskusi } = useQuery({
    queryKey: ['diskusi'],
    queryFn: () => base44.entities.Diskusi.list(),
    initialData: [],
  });

  // Statistics
  const stats = [
    {
      title: "Total Siswa",
      value: siswaList.length,
      icon: GraduationCap,
      color: "from-purple-400 to-purple-500",
      bgColor: "bg-purple-50",
      iconColor: "text-purple-600",
      link: createPageUrl("Home") + "#siswa"
    },
    {
      title: "Total Guru",
      value: guruList.length,
      icon: Users,
      color: "from-sky-400 to-sky-500",
      bgColor: "bg-sky-50",
      iconColor: "text-sky-600",
      link: createPageUrl("Home") + "#guru"
    },
    {
      title: "Jadwal Konseling",
      value: jadwalList.length,
      icon: Calendar,
      color: "from-blue-400 to-blue-500",
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
      link: createPageUrl("Home") + "#jadwal"
    },
    {
      title: "Booking Aktif",
      value: bookingList.filter(b => b.status_masalah === "On Progres").length,
      icon: BookOpen,
      color: "from-emerald-400 to-emerald-500",
      bgColor: "bg-emerald-50",
      iconColor: "text-emerald-600",
      link: createPageUrl("Home") + "#booking"
    },
  ];

  const additionalStats = [
    {
      title: "Jurnal Harian",
      value: jurnalList.length,
      icon: BookText,
      color: "from-amber-400 to-orange-500",
      link: createPageUrl("Home") + "#jurnal"
    },
    {
      title: "Bank Materi",
      value: materiList.length,
      icon: FolderOpen,
      color: "from-teal-400 to-teal-500",
      link: createPageUrl("Home") + "#materi"
    },
    {
      title: "Diskusi Aktif",
      value: diskusiList.filter(d => d.status === "Aktif").length,
      icon: MessageSquare,
      color: "from-indigo-400 to-indigo-500",
      link: createPageUrl("ForumDiskusi")
    },
  ];

  const bookingStats = [
    {
      label: "On Progres",
      count: bookingList.filter(b => b.status_masalah === "On Progres").length,
      color: "bg-blue-100 text-blue-800",
      icon: Clock
    },
    {
      label: "Selesai",
      count: bookingList.filter(b => b.status_masalah === "Selesai").length,
      color: "bg-green-100 text-green-800",
      icon: CheckCircle
    },
    {
      label: "Pending",
      count: bookingList.filter(b => b.status_masalah === "Pending").length,
      color: "bg-yellow-100 text-yellow-800",
      icon: AlertCircle
    },
  ];

  const isLoading = loadingSiswa || loadingGuru || loadingJadwal || loadingBooking;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-sky-400 to-blue-500 rounded-2xl p-8 shadow-xl border-2 border-sky-300">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg">
            <TrendingUp className="w-8 h-8 text-sky-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
            <p className="text-sky-100 text-lg">Selamat datang di Sistem Manajemen Konseling Sekolah</p>
          </div>
        </div>
      </div>

      {/* Main Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Link key={index} to={stat.link}>
              <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 border-sky-200 cursor-pointer transform hover:-translate-y-2 group">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-14 h-14 ${stat.bgColor} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={`w-7 h-7 ${stat.iconColor}`} />
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-sky-600 group-hover:translate-x-1 transition-all duration-300" />
                  </div>
                  <div>
                    <p className="text-gray-600 font-semibold mb-1">{stat.title}</p>
                    {isLoading ? (
                      <Skeleton className="h-10 w-20" />
                    ) : (
                      <p className={`text-4xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                        {stat.value}
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {additionalStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Link key={index} to={stat.link}>
              <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 border-2 border-sky-200 cursor-pointer group">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Icon className="w-10 h-10 text-sky-500" />
                      <div>
                        <p className="text-gray-600 font-semibold">{stat.title}</p>
                        {isLoading ? (
                          <Skeleton className="h-8 w-16 mt-1" />
                        ) : (
                          <p className={`text-2xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                            {stat.value}
                          </p>
                        )}
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-sky-600 group-hover:translate-x-1 transition-all duration-300" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* Booking Status Overview */}
      <Card className="border-2 border-sky-200 shadow-xl">
        <CardHeader className="bg-gradient-to-r from-sky-100 to-blue-100 border-b-2 border-sky-200">
          <CardTitle className="text-2xl font-bold text-gray-900 flex items-center gap-3">
            <BookOpen className="w-6 h-6 text-sky-600" />
            Status Booking Konseling
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          {loadingBooking ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {Array(3).fill(0).map((_, i) => (
                <Skeleton key={i} className="h-24" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {bookingStats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="bg-white border-2 border-sky-200 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-gray-600 font-semibold mb-1">{stat.label}</p>
                        <p className="text-3xl font-bold text-gray-900">{stat.count}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="border-2 border-sky-200 shadow-xl">
        <CardHeader className="bg-gradient-to-r from-sky-100 to-blue-100 border-b-2 border-sky-200">
          <CardTitle className="text-2xl font-bold text-gray-900">Akses Cepat</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link to={createPageUrl("Home") + "#siswa"}>
              <Button className="w-full h-auto py-4 bg-gradient-to-r from-purple-400 to-purple-500 hover:from-purple-500 hover:to-purple-600 flex-col gap-2">
                <GraduationCap className="w-6 h-6" />
                <span className="text-sm font-semibold">Data Siswa</span>
              </Button>
            </Link>
            <Link to={createPageUrl("Home") + "#booking"}>
              <Button className="w-full h-auto py-4 bg-gradient-to-r from-emerald-400 to-emerald-500 hover:from-emerald-500 hover:to-emerald-600 flex-col gap-2">
                <BookOpen className="w-6 h-6" />
                <span className="text-sm font-semibold">Booking</span>
              </Button>
            </Link>
            <Link to={createPageUrl("Home") + "#materi"}>
              <Button className="w-full h-auto py-4 bg-gradient-to-r from-teal-400 to-teal-500 hover:from-teal-500 hover:to-teal-600 flex-col gap-2">
                <FolderOpen className="w-6 h-6" />
                <span className="text-sm font-semibold">Materi</span>
              </Button>
            </Link>
            <Link to={createPageUrl("ForumDiskusi")}>
              <Button className="w-full h-auto py-4 bg-gradient-to-r from-indigo-400 to-indigo-500 hover:from-indigo-500 hover:to-indigo-600 flex-col gap-2">
                <MessageSquare className="w-6 h-6" />
                <span className="text-sm font-semibold">Forum</span>
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}