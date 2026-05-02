"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, UserRound, Calendar, Activity } from "lucide-react";
import { patientsAPI, doctorsAPI, appointmentsAPI } from "@/lib/api";
import Link from "next/link";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalPatients: 0,
    totalDoctors: 0,
    todayAppointments: 0,
    pendingAppointments: 0,
  });
  const [recentAppointments, setRecentAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [patients, doctors, todayAppointments, allAppointments] = await Promise.all([
          patientsAPI.getAll(),
          doctorsAPI.getAll(),
          appointmentsAPI.getToday(),
          appointmentsAPI.getAll(),
        ]);

        // Get upcoming appointments (today or future)
        const now = new Date();
        const upcomingAppointments = allAppointments
          .filter((a: any) => new Date(a.date) >= now)
          .sort((a: any, b: any) => new Date(a.date).getTime() - new Date(b.date).getTime())
          .slice(0, 5);

        setStats({
          totalPatients: patients.length,
          totalDoctors: doctors.length,
          todayAppointments: todayAppointments.length,
          pendingAppointments: allAppointments.filter((a: any) => a.status === "SCHEDULED").length,
        });

        setRecentAppointments(upcomingAppointments);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const statCards = [
    {
      title: "Total Patients",
      value: stats.totalPatients,
      icon: Users,
      color: "text-teal-600",
      bgColor: "bg-teal-100",
    },
    {
      title: "Total Doctors",
      value: stats.totalDoctors,
      icon: UserRound,
      color: "text-rose-600",
      bgColor: "bg-rose-100",
    },
    {
      title: "Today's Appointments",
      value: stats.todayAppointments,
      icon: Calendar,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      title: "Pending Appointments",
      value: stats.pendingAppointments,
      icon: Activity,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
  ];

  if (loading) {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i}><CardContent className="h-24 animate-pulse" /></Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard - Haq Homo Clinic</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-full ${stat.bgColor}`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Appointments</CardTitle>
          </CardHeader>
          <CardContent>
            {recentAppointments.length > 0 ? (
              <div className="space-y-3">
                {recentAppointments.map((appointment: any) => (
                  <div
                    key={appointment.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div>
                      <p className="font-medium">
                        {appointment.patient?.firstName} {appointment.patient?.lastName}
                      </p>
                      <p className="text-sm text-gray-500">
                        with Dr. {appointment.doctor?.firstName} {appointment.doctor?.lastName}
                      </p>
                      <p className="text-xs text-gray-400">
                        {new Date(appointment.date).toLocaleDateString()} at {new Date(appointment.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 text-xs font-medium rounded-full ${
                        appointment.status === "COMPLETED"
                          ? "bg-green-100 text-green-800"
                          : appointment.status === "SCHEDULED"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {appointment.status}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">No upcoming appointments</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link
              href="/patients"
              className="flex items-center gap-3 p-4 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors"
            >
              <Users className="w-5 h-5 text-teal-600" />
              <div>
                <p className="font-medium text-teal-900">Add New Patient</p>
                <p className="text-sm text-teal-600">Register a new patient</p>
              </div>
            </Link>
            <Link
              href="/appointments"
              className="flex items-center gap-3 p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
            >
              <Calendar className="w-5 h-5 text-purple-600" />
              <div>
                <p className="font-medium text-purple-900">Manage Appointments</p>
                <p className="text-sm text-purple-600">View and manage appointments</p>
              </div>
            </Link>
            <Link
              href="/medical-records"
              className="flex items-center gap-3 p-4 bg-rose-50 hover:bg-rose-100 rounded-lg transition-colors"
            >
              <Activity className="w-5 h-5 text-rose-600" />
              <div>
                <p className="font-medium text-rose-900">Add Medical Record</p>
                <p className="text-sm text-rose-600">Create a new medical record</p>
              </div>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
