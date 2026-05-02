"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Info,
  Stethoscope,
  Calendar,
  LayoutDashboard,
  Users,
  UserRound,
  FileText,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";

const publicNavigation = [
  { name: "Home", href: "/", icon: Home },
  { name: "About Dr. Halima", href: "/about", icon: Info },
  { name: "Specialties", href: "/specialties", icon: Stethoscope },
  { name: "Book Appointment", href: "/appointments", icon: Calendar },
];

const adminNavigation = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Patients", href: "/patients", icon: Users },
  { name: "Doctors", href: "/doctors", icon: UserRound },
  { name: "Appointments", href: "/appointments", icon: Calendar },
  { name: "Medical Records", href: "/medical-records", icon: FileText },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin") || pathname === "/patients" || pathname === "/doctors" || pathname === "/medical-records" || pathname === "/settings";

  const navigation = isAdmin ? adminNavigation : publicNavigation;

  return (
    <div className="flex flex-col w-64 bg-white border-r">
      <div className="flex flex-col h-20 px-6 border-b justify-center">
        <h1 className="text-lg font-bold text-teal-600">Haq Homo Clinic</h1>
        <p className="text-xs text-gray-500">Dr. Halima Haqin</p>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {!isAdmin && (
          <div className="mb-4">
            <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Patient Menu
            </p>
          </div>
        )}
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                isActive
                  ? "bg-teal-50 text-teal-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <Icon className="w-5 h-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t">
        {!isAdmin ? (
          <Link
            href="/admin"
            className="flex items-center gap-2 px-4 py-2 text-sm text-gray-500 hover:text-teal-600 transition-colors"
          >
            <LayoutDashboard className="w-4 h-4" />
            Staff Login
          </Link>
        ) : (
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center text-white text-sm font-semibold">
              A
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">Admin</p>
              <p className="text-xs text-gray-500">Haq Homo Clinic</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
