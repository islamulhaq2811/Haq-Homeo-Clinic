"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Activity,
  Heart,
  Baby,
  Users,
  Syringe,
  Thermometer,
  Pill,
  Calendar,
  ChevronRight,
  CheckCircle,
} from "lucide-react";
import Link from "next/link";

export default function SpecialtiesPage() {
  const specialties = [
    {
      title: "General Medicine",
      icon: Activity,
      color: "blue",
      description:
        "Comprehensive primary care for adults including preventive care, chronic disease management, and acute illness treatment.",
      services: [
        "Annual health checkups",
        "Chronic disease management",
        "Acute illness treatment",
        "Health screenings",
        "Vaccinations",
        "Lifestyle counseling",
      ],
      diseases: [
        "Hypertension",
        "Diabetes",
        "Thyroid disorders",
        "Respiratory infections",
        "Digestive disorders",
        "Skin conditions",
      ],
    },
    {
      title: "Women's Health",
      icon: Heart,
      color: "rose",
      description:
        "Specialized care for women at all stages of life, from adolescence through menopause and beyond.",
      services: [
        "Gynecological examinations",
        "Family planning",
        "Menopause management",
        "Breast health screening",
        "Pap smears",
        "Hormonal imbalance treatment",
      ],
      diseases: [
        "PCOS",
        "Endometriosis",
        "Menstrual disorders",
        "Urinary tract infections",
        "Cervical dysplasia",
        "Osteoporosis",
      ],
    },
    {
      title: "Pediatrics",
      icon: Baby,
      color: "green",
      description:
        "Gentle and thorough medical care for infants, children, and adolescents in a child-friendly environment.",
      services: [
        "Well-child visits",
        "Developmental assessments",
        "Immunizations",
        "School physicals",
        "Growth monitoring",
        "Nutrition counseling",
      ],
      diseases: [
        "Common cold & flu",
        "Ear infections",
        "Allergies",
        "Asthma",
        "Childhood obesity",
        "Skin rashes",
      ],
    },
    {
      title: "Chronic Disease Management",
      icon: Users,
      color: "purple",
      description:
        "Long-term care and support for patients with chronic conditions to improve quality of life and prevent complications.",
      services: [
        "Regular monitoring",
        "Medication management",
        "Lifestyle modification plans",
        "Complication screening",
        "Patient education",
        "Care coordination",
      ],
      diseases: [
        "Type 1 & 2 Diabetes",
        "Hypertension",
        "Heart disease",
        "COPD",
        "Chronic kidney disease",
        "Arthritis",
      ],
    },
    {
      title: "Preventive Care",
      icon: Syringe,
      color: "teal",
      description:
        "Proactive healthcare focused on preventing diseases before they occur through screenings and lifestyle interventions.",
      services: [
        "Health risk assessments",
        "Cancer screenings",
        "Cardiovascular risk evaluation",
        "Immunizations",
        "Weight management",
        "Smoking cessation",
      ],
      diseases: [
        "Preventable cancers",
        "Heart disease",
        "Stroke",
        "Type 2 Diabetes",
        "Infectious diseases",
        "Osteoporosis",
      ],
    },
    {
      title: "Acute Care",
      icon: Thermometer,
      color: "orange",
      description:
        "Prompt diagnosis and treatment of sudden illnesses and injuries to get you back to health quickly.",
      services: [
        "Same-day appointments",
        "Urgent care services",
        "Diagnostic testing",
        "Wound care",
        "Infection treatment",
        "Pain management",
      ],
      diseases: [
        "Flu & colds",
        "Strep throat",
        "Urinary infections",
        "Skin infections",
        "Minor injuries",
        "Gastroenteritis",
      ],
    },
  ];

  const treatments = [
    {
      icon: Pill,
      title: "Medication Management",
      description:
        "Careful prescription and monitoring of medications to ensure effectiveness and minimize side effects.",
    },
    {
      icon: Activity,
      title: "Diagnostic Testing",
      description:
        "In-house and referral lab services for accurate diagnosis including blood tests, imaging, and more.",
    },
    {
      icon: Heart,
      title: "Lifestyle Counseling",
      description:
        "Personalized guidance on diet, exercise, stress management, and other lifestyle factors affecting health.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-600 to-teal-800 text-white">
        <div className="p-8 md:p-12 lg:p-16">
          <div className="max-w-4xl">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-5 h-5 text-teal-200" />
              <span className="text-teal-100 text-sm font-medium">
                Medical Services
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Our Specialties & Services
            </h1>
            <p className="text-xl text-teal-100 mb-6 max-w-2xl">
              Dr. Halima Haqin offers comprehensive medical care across
              multiple specialties to address all your healthcare needs.
            </p>
            <Link href="/appointments">
              <Button
                size="lg"
                className="bg-white text-teal-700 hover:bg-teal-50"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Book a Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Specialties Grid */}
      <section className="p-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Medical Specialties
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            From routine checkups to specialized treatments, we provide complete
            healthcare services for you and your family.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {specialties.map((specialty) => {
            const Icon = specialty.icon;
            const colorClasses = {
              blue: "bg-blue-100 text-blue-600",
              rose: "bg-rose-100 text-rose-600",
              green: "bg-green-100 text-green-600",
              purple: "bg-purple-100 text-purple-600",
              teal: "bg-teal-100 text-teal-600",
              orange: "bg-orange-100 text-orange-600",
            };

            return (
              <Card
                key={specialty.title}
                className="border-0 shadow-md hover:shadow-lg transition-shadow"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 ${
                        colorClasses[specialty.color as keyof typeof colorClasses]
                      }`}
                    >
                      <Icon className="w-7 h-7" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {specialty.title}
                      </h3>
                      <p className="text-gray-600 mb-4">
                        {specialty.description}
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-teal-600" />
                            Services
                          </h4>
                          <ul className="space-y-1">
                            {specialty.services.slice(0, 4).map((service) => (
                              <li
                                key={service}
                                className="text-sm text-gray-600 flex items-start gap-2"
                              >
                                <span className="text-teal-600 mt-1">•</span>
                                {service}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                            <Thermometer className="w-4 h-4 text-rose-600" />
                            Conditions Treated
                          </h4>
                          <ul className="space-y-1">
                            {specialty.diseases.slice(0, 4).map((disease) => (
                              <li
                                key={disease}
                                className="text-sm text-gray-600 flex items-start gap-2"
                              >
                                <span className="text-rose-600 mt-1">•</span>
                                {disease}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Treatment Approaches */}
      <section className="p-8 bg-white">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Our Treatment Approaches
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We combine evidence-based medicine with personalized care to deliver
            the best outcomes for our patients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {treatments.map((treatment) => {
            const Icon = treatment.icon;
            return (
              <Card
                key={treatment.title}
                className="border-0 shadow-md text-center"
              >
                <CardContent className="p-6">
                  <div className="w-14 h-14 rounded-full bg-teal-100 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7 text-teal-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {treatment.title}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {treatment.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Common Conditions Section */}
      <section className="p-8">
        <Card className="border-0 shadow-md bg-gradient-to-br from-teal-50 to-rose-50">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Common Conditions We Treat
              </h2>
              <p className="text-gray-600">
                Don't see your condition? Contact us to learn how we can help.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                "Hypertension",
                "Diabetes",
                "Thyroid Disorders",
                "PCOS",
                "Asthma",
                "Allergies",
                "Infections",
                "Digestive Issues",
                "Skin Conditions",
                "Joint Pain",
                "Headaches",
                "Menstrual Disorders",
              ].map((condition) => (
                <div
                  key={condition}
                  className="flex items-center gap-2 p-3 bg-white rounded-lg shadow-sm"
                >
                  <CheckCircle className="w-4 h-4 text-teal-600 flex-shrink-0" />
                  <span className="text-sm text-gray-700">{condition}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* CTA Section */}
      <section className="p-8">
        <Card className="bg-gradient-to-r from-teal-600 to-teal-700 border-0 text-white">
          <CardContent className="p-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">
                  Need Medical Advice?
                </h2>
                <p className="text-teal-100">
                  Book an appointment today and get personalized care from Dr.
                  Halima Haqin.
                </p>
              </div>
              <Link href="/appointments">
                <Button
                  size="lg"
                  className="bg-white text-teal-700 hover:bg-teal-50"
                >
                  Book Now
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
