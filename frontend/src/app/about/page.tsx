"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  GraduationCap,
  Award,
  Clock,
  Users,
  Calendar,
  ChevronRight,
  Stethoscope,
  Heart,
  Shield,
} from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  const qualifications = [
    {
      degree: "Doctor of Medicine (MD)",
      institution: " prestigious Medical University",
      year: "2010",
    },
    {
      degree: "Residency in General Medicine",
      institution: "University Hospital",
      year: "2014",
    },
    {
      degree: "Fellowship in Women's Health",
      institution: "International Medical Center",
      year: "2016",
    },
  ];

  const experiences = [
    {
      title: "Chief Medical Officer",
      location: "City General Hospital",
      period: "2018 - Present",
    },
    {
      title: "Senior Consultant",
      location: "HealthFirst Medical Center",
      period: "2016 - 2018",
    },
    {
      title: "Resident Physician",
      location: "University Hospital",
      period: "2014 - 2016",
    },
  ];

  const stats = [
    { label: "Years of Experience", value: "10+", icon: Clock },
    { label: "Patients Treated", value: "5000+", icon: Users },
    { label: "Successful Surgeries", value: "500+", icon: Stethoscope },
    { label: "Satisfaction Rate", value: "98%", icon: Heart },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-600 to-teal-800 text-white">
        <div className="p-8 md:p-12 lg:p-16">
          <div className="max-w-4xl">
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-5 h-5 text-teal-200" />
              <span className="text-teal-100 text-sm font-medium">
                Meet Your Doctor
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Dr. Halima Haqin
            </h1>
            <p className="text-xl text-teal-100 mb-6">
              MD, Board Certified Physician | General Medicine & Women's Health
              Specialist
            </p>
            <Link href="/appointments">
              <Button
                size="lg"
                className="bg-white text-teal-700 hover:bg-teal-50"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Book Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="p-8 -mt-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label} className="bg-white shadow-lg border-0">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center mx-auto mb-3">
                    <Icon className="w-6 h-6 text-teal-600" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* About Content */}
      <section className="p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Bio */}
          <div>
            <Card className="border-0 shadow-md">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  About Dr. Halima
                </h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Dr. Halima Haqin is a dedicated and compassionate physician
                    with over 10 years of experience in providing exceptional
                    healthcare services. She founded Haq Homo Clinic with a vision
                    to make quality healthcare accessible to everyone in the
                    community.
                  </p>
                  <p>
                    Specializing in General Medicine and Women's Health, Dr.
                    Haqin believes in a holistic approach to patient care. She
                    takes the time to understand each patient's unique needs and
                    creates personalized treatment plans that address both
                    immediate concerns and long-term wellness.
                  </p>
                  <p>
                    Her commitment to continuous learning keeps her updated with
                    the latest medical advancements, ensuring her patients receive
                    the most current and effective treatments available.
                  </p>
                </div>

                <div className="mt-8 p-4 bg-teal-50 rounded-lg border-l-4 border-teal-500">
                  <blockquote className="text-teal-800 italic">
                    "Every patient deserves to be treated with dignity,
                    compassion, and the highest standard of medical care. This is
                    the foundation of my practice."
                  </blockquote>
                  <p className="text-teal-600 text-sm mt-2">
                    — Dr. Halima Haqin
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Philosophy */}
          <div className="space-y-6">
            <Card className="border-0 shadow-md">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Medical Philosophy
                </h2>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center flex-shrink-0">
                      <Heart className="w-5 h-5 text-rose-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        Patient-Centered Care
                      </h3>
                      <p className="text-sm text-gray-600">
                        Every treatment plan is tailored to the individual's
                        needs, preferences, and lifestyle.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <Shield className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        Preventive Medicine
                      </h3>
                      <p className="text-sm text-gray-600">
                        Focus on preventing diseases before they occur through
                        regular screenings and lifestyle guidance.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                      <GraduationCap className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        Evidence-Based Practice
                      </h3>
                      <p className="text-sm text-gray-600">
                        All treatments follow the latest medical research and
                        clinical guidelines.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="p-8 bg-white">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Education & Training
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Dr. Haqin's extensive training and continuous professional
            development ensure the highest quality of care.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {qualifications.map((qual, index) => (
            <Card key={index} className="border-0 shadow-md">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-6 h-6 text-teal-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">
                      {qual.degree}
                    </h3>
                    <p className="text-gray-600">{qual.institution}</p>
                    <p className="text-sm text-teal-600 mt-1">
                      {qual.year}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section className="p-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Professional Experience
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A distinguished career marked by excellence in patient care and
            medical leadership.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {experiences.map((exp, index) => (
            <Card key={index} className="border-0 shadow-md">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center flex-shrink-0">
                    <Stethoscope className="w-6 h-6 text-rose-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{exp.title}</h3>
                    <p className="text-gray-600">{exp.location}</p>
                    <p className="text-sm text-rose-600 mt-1">{exp.period}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="p-8">
        <Card className="bg-gradient-to-r from-teal-600 to-teal-700 border-0 text-white">
          <CardContent className="p-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">
                  Schedule a Consultation
                </h2>
                <p className="text-teal-100">
                  Take the first step towards better health with Dr. Halima
                  Haqin.
                </p>
              </div>
              <Link href="/appointments">
                <Button
                  size="lg"
                  className="bg-white text-teal-700 hover:bg-teal-50"
                >
                  Book Appointment
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
