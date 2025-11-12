import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users, Calendar, Star } from "lucide-react";
import GuruManagement from "../components/konseling/GuruManagement";
import JadwalManagement from "../components/konseling/JadwalManagement";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="mb-10 text-center relative">
        <div className="inline-block mb-4">
          <div className="flex items-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-full shadow-lg">
            <Star className="w-5 h-5 text-yellow-300" />
            <span className="text-sm font-semibold">Sistem Terpadu & Modern</span>
          </div>
        </div>
        <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 bg-clip-text text-transparent mb-3">
          Kelola Jadwal Konseling
        </h2>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Atur data guru dan jadwal konseling dengan mudah, cepat, dan efisien
        </p>
      </div>

      {/* Main Tabs */}
      <Tabs defaultValue="guru" className="w-full">
        <div className="flex justify-center mb-10">
          <TabsList className="grid w-full max-w-lg grid-cols-2 h-16 bg-white shadow-xl rounded-2xl p-2 border-2 border-blue-100">
            <TabsTrigger 
              value="guru" 
              className="flex items-center gap-3 rounded-xl text-base font-semibold data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-blue-700 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300"
            >
              <Users className="w-5 h-5" />
              <span className="hidden sm:inline">Data Guru</span>
              <span className="sm:hidden">Guru</span>
            </TabsTrigger>
            <TabsTrigger 
              value="jadwal"
              className="flex items-center gap-3 rounded-xl text-base font-semibold data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-blue-700 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300"
            >
              <Calendar className="w-5 h-5" />
              <span className="hidden sm:inline">Jadwal Konseling</span>
              <span className="sm:hidden">Jadwal</span>
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="guru">
          <GuruManagement />
        </TabsContent>

        <TabsContent value="jadwal">
          <JadwalManagement />
        </TabsContent>
      </Tabs>
    </div>
  );
}