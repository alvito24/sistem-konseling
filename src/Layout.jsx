import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
  Home, 
  Users, 
  Calendar, 
  BookOpen, 
  BookText, 
  FolderOpen, 
  MessageSquare, 
  GraduationCap,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  FileCheck,
  Shield,
  BookMarked,
  Briefcase,
  LogOut,
  User
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Layout({ children, currentPageName }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    const loadUserData = async () => {
      try {
        const user = await base44.auth.me();
        setCurrentUser(user);
        
        // Cari role_custom dari User entity berdasarkan email
        const userList = await base44.entities.User.list();
        const userData = userList.find(u => u.email === user.email);
        
        if (userData && userData.status_akun === "Aktif") {
          setUserRole(userData.role_custom);
        } else if (userData && userData.status_akun === "Non-Aktif") {
          // User tidak aktif, logout
          alert("Akun Anda telah dinonaktifkan. Silakan hubungi administrator.");
          base44.auth.logout();
        } else {
          // User belum terdaftar di User entity, cek apakah admin
          if (user.role === "admin") {
            setUserRole("Admin");
          } else {
            // User tidak memiliki role, arahkan ke halaman info
            setUserRole(null);
          }
        }
      } catch (error) {
        console.error("Error loading user:", error);
        setCurrentUser(null);
        setUserRole(null);
      }
    };

    loadUserData();
  }, []);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const toggleCollapse = () => setSidebarCollapsed(!sidebarCollapsed);

  const handleLogout = () => {
    base44.auth.logout();
  };

  // Helper function to check if user has access to a module
  const hasAccess = (allowedRoles) => {
    if (!userRole) return false;
    if (userRole === "Admin") return true;
    return allowedRoles.includes(userRole);
  };

  // Define menu items with access control based on requirements:
  // - Siswa: Booking Konseling, Jurnal Harian, Browser Materi, Forum Diskusi
  // - Guru BK: Dashboard, Jadwal Konseling, Review Jurnal, Bank Materi, Browser Materi, Kelola Diskusi, Forum Diskusi
  // - Guru Wali Kelas: Dashboard, Browser Materi, Kelola Diskusi, Forum Diskusi
  // - Admin: Semua modul
  const allMenuItems = [
    { name: "Dashboard", icon: Home, page: "Dashboard", allowedRoles: ["Admin", "Guru BK", "Guru Wali Kelas"] },
    { name: "Data Siswa", icon: GraduationCap, page: "DataSiswa", allowedRoles: ["Admin"] },
    { name: "Data Guru", icon: Users, page: "DataGuru", allowedRoles: ["Admin"] },
    { name: "Jadwal Konseling", icon: Calendar, page: "JadwalKonseling", allowedRoles: ["Admin", "Guru BK"] },
    { name: "Booking Konseling", icon: BookOpen, page: "BookingKonseling", allowedRoles: ["Admin", "Siswa"] },
    { name: "Jurnal Harian", icon: BookText, page: "JurnalHarian", allowedRoles: ["Admin", "Siswa"] },
    { name: "Review Jurnal", icon: FileCheck, page: "ReviewJurnal", allowedRoles: ["Admin", "Guru BK"] },
    { name: "Bank Materi", icon: FolderOpen, page: "BankMateri", allowedRoles: ["Admin", "Guru BK"] },
    { name: "Browser Materi", icon: BookMarked, page: "BrowserMateri", allowedRoles: ["Admin", "Guru BK", "Guru Wali Kelas", "Siswa"] },
    { name: "Kelola Diskusi", icon: Briefcase, page: "KelolaDiskusi", allowedRoles: ["Admin", "Guru BK", "Guru Wali Kelas"] },
    { name: "Forum Diskusi", icon: MessageSquare, page: "ForumDiskusi", allowedRoles: ["Admin", "Guru BK", "Guru Wali Kelas", "Siswa"] },
    { name: "Kelola User", icon: Shield, page: "KelolaUser", allowedRoles: ["Admin"] },
  ];

  // Filter menu items based on user role
  const menuItems = allMenuItems.filter(item => hasAccess(item.allowedRoles));

  // Show message if user doesn't have role
  if (currentUser && !userRole) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-sky-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 text-center">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="w-10 h-10 text-red-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-3">Akses Ditolak</h1>
          <p className="text-gray-600 mb-6">
            Akun Anda belum terdaftar dalam sistem atau belum diberi akses. Silakan hubungi administrator untuk mengatur akun Anda.
          </p>
          <Button
            onClick={handleLogout}
            className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700"
          >
            <LogOut className="w-5 h-5 mr-2" />
            Logout
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-sky-50">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-gradient-to-r from-sky-400 to-blue-500 shadow-lg z-50 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleSidebar}
              className="text-white hover:bg-white/20"
            >
              <Menu className="w-6 h-6" />
            </Button>
            <h1 className="text-lg font-bold text-white">Konseling Sekolah</h1>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen bg-white shadow-2xl z-50 transition-all duration-300 border-r-2 border-sky-200 overflow-y-auto ${
          sidebarCollapsed ? "lg:w-20" : "lg:w-72"
        } ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        {/* Sidebar Header */}
        <div className="bg-gradient-to-r from-sky-400 to-blue-500 p-6 border-b-2 border-sky-300 sticky top-0 z-10">
          <div className="flex items-center justify-between">
            {!sidebarCollapsed && (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg">
                  <GraduationCap className="w-6 h-6 text-sky-600" />
                </div>
                <div>
                  <h2 className="text-white font-bold text-lg">Konseling</h2>
                  <p className="text-sky-100 text-xs">Manajemen Sekolah</p>
                </div>
              </div>
            )}
            {sidebarCollapsed && (
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg mx-auto">
                <GraduationCap className="w-6 h-6 text-sky-600" />
              </div>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleSidebar}
              className="lg:hidden text-white hover:bg-white/20"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* User Info */}
        {!sidebarCollapsed && currentUser && (
          <div className="p-4 border-b-2 border-sky-200 bg-gradient-to-br from-sky-50 to-white">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                <User className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-gray-900 truncate">{currentUser.full_name || currentUser.email}</p>
                <p className="text-xs text-gray-600 truncate">{userRole || "No Role"}</p>
              </div>
            </div>
          </div>
        )}

        {/* Collapse Button (Desktop Only) */}
        <div className="hidden lg:block absolute -right-3 top-24 z-20">
          <Button
            variant="outline"
            size="icon"
            onClick={toggleCollapse}
            className="w-6 h-6 rounded-full bg-white border-2 border-sky-300 shadow-lg hover:bg-sky-50"
          >
            {sidebarCollapsed ? (
              <ChevronRight className="w-4 h-4 text-sky-600" />
            ) : (
              <ChevronLeft className="w-4 h-4 text-sky-600" />
            )}
          </Button>
        </div>

        {/* Menu Items */}
        <nav className="p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPageName === item.page;
            const linkUrl = createPageUrl(item.page);

            return (
              <Link
                key={item.name}
                to={linkUrl}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${
                  isActive
                    ? "bg-gradient-to-r from-sky-400 to-blue-500 text-white shadow-lg"
                    : "text-gray-700 hover:bg-sky-50 hover:text-sky-600"
                }`}
              >
                <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? "text-white" : "text-sky-500"}`} />
                {!sidebarCollapsed && (
                  <span className="font-semibold truncate">{item.name}</span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t-2 border-sky-200 sticky bottom-0 bg-white">
          <Button
            onClick={handleLogout}
            variant="outline"
            className={`${
              sidebarCollapsed ? "w-12 h-12 p-0 mx-auto" : "w-full"
            } border-2 border-red-300 text-red-600 hover:bg-red-50 hover:border-red-400 font-semibold`}
          >
            <LogOut className={`w-5 h-5 ${sidebarCollapsed ? "" : "mr-2"}`} />
            {!sidebarCollapsed && "Logout"}
          </Button>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={toggleSidebar}
        />
      )}

      {/* Main Content */}
      <main
        className={`transition-all duration-300 min-h-screen ${
          sidebarCollapsed ? "lg:ml-20" : "lg:ml-72"
        } pt-16 lg:pt-0`}
      >
        <div className="p-4 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}