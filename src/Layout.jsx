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
  BookMarked
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Layout({ children, currentPageName }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    base44.auth.me().then(user => {
      setCurrentUser(user);
    }).catch(() => {
      setCurrentUser(null);
    });
  }, []);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const toggleCollapse = () => setSidebarCollapsed(!sidebarCollapsed);

  const userRole = currentUser?.role_custom || currentUser?.role;

  // Helper function to check if user has access to a module
  const hasAccess = (allowedRoles) => {
    if (!userRole) return false;
    if (userRole === "admin" || userRole === "Admin") return true;
    return allowedRoles.includes(userRole);
  };

  // Define menu items with access control
  const allMenuItems = [
    { name: "Dashboard", icon: Home, page: "Dashboard", allowedRoles: ["Admin", "Guru BK", "Guru Wali Kelas"] },
    { name: "Data Siswa", icon: GraduationCap, page: "Home", section: "siswa", allowedRoles: ["Admin"] },
    { name: "Data Guru", icon: Users, page: "Home", section: "guru", allowedRoles: ["Admin", "Guru BK"] },
    { name: "Jadwal Konseling", icon: Calendar, page: "Home", section: "jadwal", allowedRoles: ["Admin", "Guru BK"] },
    { name: "Booking Konseling", icon: BookOpen, page: "Home", section: "booking", allowedRoles: ["Admin", "Siswa"] },
    { name: "Jurnal Harian", icon: BookText, page: "Home", section: "jurnal", allowedRoles: ["Admin", "Siswa"] },
    { name: "Review Jurnal", icon: FileCheck, page: "Home", section: "review", allowedRoles: ["Admin", "Guru BK"] },
    { name: "Bank Materi", icon: FolderOpen, page: "Home", section: "materi", allowedRoles: ["Admin", "Guru BK"] },
    { name: "Browser Materi", icon: BookMarked, page: "BrowserMateri", allowedRoles: ["Admin", "Guru BK", "Guru Wali Kelas", "Siswa"] },
    { name: "Kelola Diskusi", icon: MessageSquare, page: "Home", section: "diskusi", allowedRoles: ["Admin", "Guru BK", "Guru Wali Kelas"] },
    { name: "Forum Diskusi", icon: MessageSquare, page: "ForumDiskusi", allowedRoles: ["Admin", "Guru BK", "Guru Wali Kelas", "Siswa"] },
    { name: "Kelola User", icon: Shield, page: "Home", section: "user", allowedRoles: ["Admin"] },
  ];

  // Filter menu items based on user role
  const menuItems = allMenuItems.filter(item => hasAccess(item.allowedRoles));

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
        className={`fixed top-0 left-0 h-screen bg-white shadow-2xl z-50 transition-all duration-300 border-r-2 border-sky-200 ${
          sidebarCollapsed ? "lg:w-20" : "lg:w-72"
        } ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        {/* Sidebar Header */}
        <div className="bg-gradient-to-r from-sky-400 to-blue-500 p-6 border-b-2 border-sky-300">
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

        {/* Collapse Button (Desktop Only) */}
        <div className="hidden lg:block absolute -right-3 top-24">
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
        <nav className="p-4 space-y-2 overflow-y-auto h-[calc(100vh-120px)]">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPageName === item.page;
            const linkUrl = item.section 
              ? `${createPageUrl(item.page)}#${item.section}` 
              : createPageUrl(item.page);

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