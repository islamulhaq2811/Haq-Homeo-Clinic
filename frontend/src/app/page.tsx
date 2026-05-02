"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Stethoscope,
  Clock,
  Phone,
  MapPin,
  Heart,
  Activity,
  Users,
  Calendar,
  ChevronRight,
  Shield,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { appointmentsAPI } from "@/lib/api";

export default function HomePage() {
  const [todayAppointments, setTodayAppointments] = useState(0);

  useEffect(() => {
    async function fetchData() {
      try {
        const appointments = await appointmentsAPI.getToday();
        setTodayAppointments(appointments.length);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    }
    fetchData();
  }, []);

  const features = [
    {
      icon: Heart,
      title: "Compassionate Care",
      description: "Patient-centered approach with empathy and understanding",
    },
    {
      icon: Stethoscope,
      title: "Expert Diagnosis",
      description: "Accurate diagnosis with modern medical techniques",
    },
    {
      icon: Clock,
      title: "Timely Service",
      description: "Minimal waiting times with scheduled appointments",
    },
    {
      icon: Shield,
      title: "Trusted Healthcare",
      description: "Years of experience serving the community",
    },
  ];

  const specialties = [
    { name: "General Medicine", icon: Activity },
    { name: "Women's Health", icon: Heart },
    { name: "Pediatrics", icon: Users },
    { name: "Chronic Disease Management", icon: Shield },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-600 to-teal-800 text-white">
        <div className="p-8 md:p-12 lg:p-16">
          <div className="max-w-4xl">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-teal-200" />
              <span className="text-teal-100 text-sm font-medium">
                Welcome to Haq Homo Clinic
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Your Health is Our
              <span className="text-teal-200"> Priority</span>
            </h1>
            <p className="text-xl text-teal-100 mb-8 max-w-2xl">
              Dr. Halima Haqin provides comprehensive medical care with a personal
              touch. Experience healthcare that puts you first.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/appointments">
                <Button
                  size="lg"
                  className="bg-white text-teal-700 hover:bg-teal-50"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Book Appointment
                </Button>
              </Link>
              <Link href="/about">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-teal-700"
                >
                  About Dr. Halima
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Info Cards */}
      <section className="p-8 -mt-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-white shadow-lg border-0">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Working Hours</p>
                  <p className="font-semibold text-gray-900">
                    Sun - Thu: 9AM - 5PM
                  </p>
                  <p className="text-sm text-gray-500">Fri - Sat: Closed</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-rose-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Contact Us</p>
                  <p className="font-semibold text-gray-900">+123 456 7890</p>
                  <p className="text-sm text-gray-500">
                    info@haqhomo-clinic.com
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="font-semibold text-gray-900">123 Medical Street</p>
                  <p className="text-sm text-gray-500">Healthcare City, HC 12345</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Features Section */}
      <section className="p-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Why Choose Haq Homo Clinic?
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We combine medical expertise with a caring approach to provide you
            with the best healthcare experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.title}
                className="border-0 shadow-md hover:shadow-lg transition-shadow"
              >
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 rounded-full bg-teal-100 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7 text-teal-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Specialties Section */}
      <section className="p-8 bg-white">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Our Specialties
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Dr. Halima Haqin specializes in various medical fields to provide
            comprehensive care for you and your family.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {specialties.map((specialty) => {
            const Icon = specialty.icon;
            return (
              <Link key={specialty.name} href="/specialties">
                <Card className="border-0 shadow-md hover:shadow-lg transition-all cursor-pointer hover:-translate-y-1">
                  <CardContent className="p-6 text-center">
                    <div className="w-14 h-14 rounded-full bg-rose-100 flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-7 h-7 text-rose-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900">
                      {specialty.name}
                    </h3>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        <div className="text-center mt-8">
          <Link href="/specialties">
            <Button variant="outline" className="text-teal-600 border-teal-600 hover:bg-teal-50">
              View All Specialties
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="p-8">
        <Card className="bg-gradient-to-r from-teal-600 to-teal-700 border-0 text-white">
          <CardContent className="p-10 text-center">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Schedule Your Visit?
            </h2>
            <p className="text-teal-100 mb-6 max-w-2xl mx-auto">
              Book an appointment today and take the first step towards better
              health. Our team is ready to assist you.
            </p>
            <Link href="/appointments">
              <Button
                size="lg"
                className="bg-white text-teal-700 hover:bg-teal-50"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Book Now
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="p-8 bg-gray-900 text-gray-400">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Haq Homo Clinic</h3>
            <p className="text-sm">
              Providing quality healthcare services with compassion and
              expertise. Your health is our mission.
            </p>
          </div>
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-white">
                  About Dr. Halima
                </Link>
              </li>
              <li>
                <Link href="/specialties" className="hover:text-white">
                  Specialties
                </Link>
              </li>
              <li>
                <Link href="/appointments" className="hover:text-white">
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                +123 456 7890
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                123 Medical Street, Healthcare City
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; 2026 Haq Homo Clinic. All rights reserved.</p>
          <p className="mt-2">
            Dr. Halima Haqin - Your Trusted Healthcare Partner
          </p>
        </div>
      </footer>
    </div>
  );
}
