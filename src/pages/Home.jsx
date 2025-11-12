import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users, Calendar } from "lucide-react";
import GuruManagement from "../components/konseling/GuruManagement";
import JadwalManagement from "../components/konseling/JadwalManagement";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="mb-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
          Kelola Jadwal Konseling
        </h2>
        <p className="text-gray-600">
          Atur data guru dan jadwal konseling dengan mudah
        </p>
      </div>

      {/* Main Tabs */}
      <Tabs defaultValue="guru" className="w-full">
        <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8 bg-white shadow-md h-12">
          <TabsTrigger 
            value="guru" 
            className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-blue-600 data-[state=active]:text-white"
          >
            <Users className="w-4 h-4" />
            <span className="hidden sm:inline">Data Guru</span>
            <span className="sm:hidden">Guru</span>
          </TabsTrigger>
          <TabsTrigger 
            value="jadwal"
            className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-purple-600 data-[state=active]:text-white"
          >
            <Calendar className="w-4 h-4" />
            <span className="hidden sm:inline">Jadwal Konseling</span>
            <span className="sm:hidden">Jadwal</span>
          </TabsTrigger>
        </TabsList>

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