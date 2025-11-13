import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users, Calendar, Star, BookOpen, GraduationCap, BookText, FolderOpen, MessageSquare, FileCheck, Shield } from "lucide-react";
import GuruManagement from "../components/konseling/GuruManagement";
import JadwalManagement from "../components/konseling/JadwalManagement";
import BookingManagement from "../components/booking/BookingManagement";
import SiswaManagement from "../components/siswa/SiswaManagement";
import JurnalHarianManagement from "../components/jurnal/JurnalHarianManagement";
import ReviewJurnalManagement from "../components/jurnal/ReviewJurnalManagement";
import MateriKonselingManagement from "../components/materi/MateriKonselingManagement";
import DiscussionManagement from "../components/diskusi/DiscussionManagement";
import UserManagement from "../components/user/UserManagement";

export default function Home() {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    base44.auth.me().then(user => {
      setCurrentUser(user);
    }).catch(() => {
      setCurrentUser(null);
    });
  }, []);

  const userRole = currentUser?.role_custom || currentUser?.role;

  // Helper function to check if user has access to a module
  const hasAccess = (allowedRoles) => {
    if (!userRole) return false;
    if (userRole === "admin" || userRole === "Admin") return true;
    return allowedRoles.includes(userRole);
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="mb-10 text-center relative">
        <div className="inline-block mb-4">
          <div className="flex items-center gap-3 bg-gradient-to-r from-sky-400 to-gray-400 text-white px-6 py-3 rounded-full shadow-lg">
            <Star className="w-5 h-5 text-yellow-300" />
            <span className="text-sm font-semibold">Sistem Terpadu & Modern</span>
          </div>
        </div>
        <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-sky-600 via-sky-500 to-gray-600 bg-clip-text text-transparent mb-3">
          Kelola Jadwal Konseling
        </h2>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Atur data siswa, guru, jadwal konseling, booking konseling, jurnal harian, dan bank materi dengan mudah, cepat, dan efisien
        </p>
      </div>

      {/* Main Tabs */}
      <Tabs defaultValue={hasAccess(["Admin"]) ? "siswa" : hasAccess(["Siswa"]) ? "booking" : "diskusi"} className="w-full">
        <div className="flex justify-center mb-10">
          <TabsList className="grid w-full max-w-7xl grid-cols-3 lg:grid-cols-9 h-auto lg:h-16 bg-white shadow-xl rounded-2xl p-2 border-2 border-sky-200 gap-2">
            {/* Data Siswa - Admin only */}
            {hasAccess(["Admin"]) && (
              <TabsTrigger 
                value="siswa" 
                className="flex items-center gap-2 rounded-xl text-xs md:text-base font-semibold data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-400 data-[state=active]:to-purple-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300"
              >
                <GraduationCap className="w-5 h-5" />
                <span className="hidden sm:inline">Siswa</span>
              </TabsTrigger>
            )}
            
            {/* Data Guru - Admin, Guru BK */}
            {hasAccess(["Admin", "Guru BK"]) && (
              <TabsTrigger 
                value="guru" 
                className="flex items-center gap-2 rounded-xl text-xs md:text-base font-semibold data-[state=active]:bg-gradient-to-r data-[state=active]:from-sky-400 data-[state=active]:to-sky-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300"
              >
                <Users className="w-5 h-5" />
                <span className="hidden sm:inline">Guru</span>
              </TabsTrigger>
            )}
            
            {/* Jadwal Konseling - Admin, Guru BK */}
            {hasAccess(["Admin", "Guru BK"]) && (
              <TabsTrigger 
                value="jadwal"
                className="flex items-center gap-2 rounded-xl text-xs md:text-base font-semibold data-[state=active]:bg-gradient-to-r data-[state=active]:from-sky-400 data-[state=active]:to-gray-400 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300"
              >
                <Calendar className="w-5 h-5" />
                <span className="hidden sm:inline">Jadwal</span>
              </TabsTrigger>
            )}
            
            {/* Booking Konseling - Admin, Siswa */}
            {hasAccess(["Admin", "Siswa"]) && (
              <TabsTrigger 
                value="booking"
                className="flex items-center gap-2 rounded-xl text-xs md:text-base font-semibold data-[state=active]:bg-gradient-to-r data-[state=active]:from-gray-400 data-[state=active]:to-slate-400 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300"
              >
                <BookOpen className="w-5 h-5" />
                <span className="hidden sm:inline">Booking</span>
              </TabsTrigger>
            )}
            
            {/* Jurnal Harian - Admin, Siswa */}
            {hasAccess(["Admin", "Siswa"]) && (
              <TabsTrigger 
                value="jurnal"
                className="flex items-center gap-2 rounded-xl text-xs md:text-base font-semibold data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-400 data-[state=active]:to-orange-400 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300"
              >
                <BookText className="w-5 h-5" />
                <span className="hidden sm:inline">Jurnal</span>
              </TabsTrigger>
            )}
            
            {/* Review Jurnal - Admin, Guru BK */}
            {hasAccess(["Admin", "Guru BK"]) && (
              <TabsTrigger 
                value="review"
                className="flex items-center gap-2 rounded-xl text-xs md:text-base font-semibold data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-400 data-[state=active]:to-teal-400 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300"
              >
                <FileCheck className="w-5 h-5" />
                <span className="hidden sm:inline">Review</span>
              </TabsTrigger>
            )}
            
            {/* Bank Materi - Admin, Guru BK */}
            {hasAccess(["Admin", "Guru BK"]) && (
              <TabsTrigger 
                value="materi"
                className="flex items-center gap-2 rounded-xl text-xs md:text-base font-semibold data-[state=active]:bg-gradient-to-r data-[state=active]:from-teal-400 data-[state=active]:to-cyan-400 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300"
              >
                <FolderOpen className="w-5 h-5" />
                <span className="hidden sm:inline">Materi</span>
              </TabsTrigger>
            )}
            
            {/* Kelola Diskusi - Admin, Guru BK, Guru Wali Kelas */}
            {hasAccess(["Admin", "Guru BK", "Guru Wali Kelas"]) && (
              <TabsTrigger 
                value="diskusi"
                className="flex items-center gap-2 rounded-xl text-xs md:text-base font-semibold data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-400 data-[state=active]:to-blue-400 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300"
              >
                <MessageSquare className="w-5 h-5" />
                <span className="hidden sm:inline">Diskusi</span>
              </TabsTrigger>
            )}

            {/* Kelola User - Admin only */}
            {hasAccess(["Admin"]) && (
              <TabsTrigger 
                value="user"
                className="flex items-center gap-2 rounded-xl text-xs md:text-base font-semibold data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500 data-[state=active]:to-purple-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300"
              >
                <Shield className="w-5 h-5" />
                <span className="hidden sm:inline">User</span>
              </TabsTrigger>
            )}
          </TabsList>
        </div>

        {hasAccess(["Admin"]) && (
          <TabsContent value="siswa">
            <SiswaManagement />
          </TabsContent>
        )}

        {hasAccess(["Admin", "Guru BK"]) && (
          <TabsContent value="guru">
            <GuruManagement />
          </TabsContent>
        )}

        {hasAccess(["Admin", "Guru BK"]) && (
          <TabsContent value="jadwal">
            <JadwalManagement />
          </TabsContent>
        )}

        {hasAccess(["Admin", "Siswa"]) && (
          <TabsContent value="booking">
            <BookingManagement />
          </TabsContent>
        )}

        {hasAccess(["Admin", "Siswa"]) && (
          <TabsContent value="jurnal">
            <JurnalHarianManagement />
          </TabsContent>
        )}

        {hasAccess(["Admin", "Guru BK"]) && (
          <TabsContent value="review">
            <ReviewJurnalManagement />
          </TabsContent>
        )}

        {hasAccess(["Admin", "Guru BK"]) && (
          <TabsContent value="materi">
            <MateriKonselingManagement />
          </TabsContent>
        )}

        {hasAccess(["Admin", "Guru BK", "Guru Wali Kelas"]) && (
          <TabsContent value="diskusi">
            <DiscussionManagement />
          </TabsContent>
        )}

        {hasAccess(["Admin"]) && (
          <TabsContent value="user">
            <UserManagement />
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}