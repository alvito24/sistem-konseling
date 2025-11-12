import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "./pages/utils";
import { GraduationCap, Sparkles, MessageSquare, Home } from "lucide-react";

export default function Layout({ children, currentPageName }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-gray-100 to-slate-200">
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-72 h-72 bg-sky-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-gray-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-slate-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Header */}
      <header className="relative bg-gradient-to-r from-sky-400 via-sky-300 to-gray-400 shadow-xl border-b-4 border-sky-500 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-white rounded-2xl blur opacity-50"></div>
                <div className="relative w-14 h-14 bg-gradient-to-br from-white to-sky-100 rounded-2xl flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform duration-300">
                  <GraduationCap className="w-8 h-8 text-sky-700" />
                </div>
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-2">
                  Aplikasi Hati dan Layar Bersatu
                  <Sparkles className="w-6 h-6 text-yellow-300 animate-pulse" />
                </h1>
                <p className="text-sm text-sky-50">Manajemen Jadwal Konseling Sekolah</p>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center gap-3">
              <Link
                to={createPageUrl('Home')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold transition-all duration-300 ${
                  currentPageName === 'Home'
                    ? 'bg-white text-sky-700 shadow-lg'
                    : 'text-white hover:bg-white/20'
                }`}
              >
                <Home className="w-5 h-5" />
                <span className="hidden md:inline">Beranda</span>
              </Link>
              <Link
                to={createPageUrl('ForumDiskusi')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold transition-all duration-300 ${
                  currentPageName === 'ForumDiskusi' || currentPageName === 'DetailDiskusi'
                    ? 'bg-white text-sky-700 shadow-lg'
                    : 'text-white hover:bg-white/20'
                }`}
              >
                <MessageSquare className="w-5 h-5" />
                <span className="hidden md:inline">Forum</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative container mx-auto px-4 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="relative bg-gradient-to-r from-sky-400 via-sky-300 to-gray-400 border-t-4 border-sky-500 mt-16">
        <div className="container mx-auto px-4 py-6 text-center">
          <p className="text-sm text-white">© 2025 Sistem Konseling Sekolah - Kelola dengan Mudah dan Efisien</p>
        </div>
      </footer>
    </div>
  );
}