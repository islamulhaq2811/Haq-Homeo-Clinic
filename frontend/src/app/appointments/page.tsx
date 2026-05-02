"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Calendar,
  Clock,
  CheckCircle,
  Phone,
  Mail,
  User,
  Stethoscope,
  ChevronRight,
  Info,
} from "lucide-react";
import Link from "next/link";
import { appointmentsAPI, doctorsAPI, patientsAPI } from "@/lib/api";

interface Doctor {
  id: string;
  firstName: string;
  lastName: string;
  specialty: string;
}

export default function BookAppointmentPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    doctorId: "",
    appointmentDate: "",
    appointmentTime: "",
    reason: "",
    notes: "",
  });

  useEffect(() => {
    async function fetchDoctors() {
      try {
        const doctorsData = await doctorsAPI.getAll();
        setDoctors(doctorsData);
        // Set default doctor if available
        if (doctorsData.length > 0) {
          setFormData((prev) => ({ ...prev, doctorId: doctorsData[0].id }));
        }
      } catch (error) {
        console.error("Error fetching doctors:", error);
      }
    }
    fetchDoctors();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    // Validate doctor selection
    if (!formData.doctorId) {
      alert('Please select a doctor');
      return;
    }

    setLoading(true);

    try {
      // Step 1: Create the patient
      const patientData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
      };

      const patient = await patientsAPI.create(patientData);

      // Step 2: Create the appointment with the patient ID
      const appointmentDateTime = new Date(
        `${formData.appointmentDate}T${formData.appointmentTime}`
      );

      const appointmentData = {
        patientId: patient.id,
        doctorId: formData.doctorId,
        date: appointmentDateTime.toISOString(),
        status: 'SCHEDULED',
        notes: formData.notes || `Reason: ${formData.reason}`,
      };

      await appointmentsAPI.create(appointmentData);

      setSubmitted(true);
    } catch (error) {
      console.error('Error booking appointment:', error);
      alert('Failed to book appointment. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  const timeSlots = [
    "09:00",
    "09:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "14:00",
    "14:30",
    "15:00",
    "15:30",
    "16:00",
    "16:30",
  ];

  const reasons = [
    "General Consultation",
    "Follow-up Visit",
    "Annual Checkup",
    "Vaccination",
    "Lab Results Review",
    "Women's Health",
    "Pediatric Visit",
    "Chronic Disease Management",
    "Other",
  ];

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-2xl mx-auto">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-12 text-center">
              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                Appointment Request Received!
              </h1>
              <p className="text-gray-600 mb-6">
                Thank you {formData.firstName}! Your appointment request has been
                submitted successfully. Our team will contact you within 24
                hours to confirm your booking.
              </p>
              <div className="bg-teal-50 p-6 rounded-lg mb-8">
                <h3 className="font-semibold text-teal-900 mb-2">What happens next?</h3>
                <ul className="text-teal-800 text-sm space-y-2 text-left">
                  <li>• We'll review your request</li>
                  <li>• You'll receive a confirmation call within 24 hours</li>
                  <li>• Please arrive 15 minutes before your appointment</li>
                  <li>• Bring your ID and insurance card (if applicable)</li>
                </ul>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/">
                  <Button variant="outline">Return to Home</Button>
                </Link>
                <Link href="/about">
                  <Button>
                    Learn More About Dr. Halima
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-600 to-teal-800 text-white">
        <div className="p-8 md:p-12 lg:p-16">
          <div className="max-w-4xl">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-teal-200" />
              <span className="text-teal-100 text-sm font-medium">Book Your Visit</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Schedule an Appointment
            </h1>
            <p className="text-xl text-teal-100 mb-6 max-w-2xl">
              Book your consultation with Dr. Halima Haqin. We typically
              confirm appointments within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Working Hours Banner */}
      <section className="p-8 -mt-8">
        <Card className="bg-white shadow-lg border-0">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Working Hours</p>
                  <p className="text-sm text-gray-600">
                    Sunday - Thursday: 9:00 AM - 5:00 PM
                  </p>
                  <p className="text-sm text-gray-500">Friday - Saturday: Closed</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-teal-600">
                <Info className="w-4 h-4" />
                <span>Emergency? Call +123 456 7890</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Booking Form */}
      <section className="p-8">
        <div className="max-w-4xl mx-auto">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl">Appointment Booking Form</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <User className="w-5 h-5 text-teal-600" />
                    Personal Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">
                        First Name *
                      </Label>
                      <Input
                        id="firstName"
                        value={formData.firstName}
                        onChange={(e) =>
                          setFormData({ ...formData, firstName: e.target.value })
                        }
                        required
                        placeholder="Enter your first name"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e) =>
                          setFormData({ ...formData, lastName: e.target.value })
                        }
                        required
                        placeholder="Enter your last name"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        Email Address *
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        required
                        placeholder="your@email.com"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone" className="flex items-center gap-2">
                        <Phone className="w-4 h-4" />
                        Phone Number *
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        required
                        placeholder="+123 456 7890"
                      />
                    </div>
                  </div>
                </div>

                <hr className="border-gray-200" />

                {/* Appointment Details */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-teal-600" />
                    Appointment Details
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="doctorId" className="flex items-center gap-2">
                        <Stethoscope className="w-4 h-4" />
                        Select Doctor *
                      </Label>
                      <select
                        id="doctorId"
                        value={formData.doctorId}
                        onChange={(e) =>
                          setFormData({ ...formData, doctorId: e.target.value })
                        }
                        required
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <option value="" disabled>Choose a doctor</option>
                        {doctors.length === 0 ? (
                          <option value="" disabled>Loading doctors...</option>
                        ) : (
                          doctors.map((doctor) => (
                            <option key={doctor.id} value={doctor.id}>
                              Dr. {doctor.firstName} {doctor.lastName}
                              {doctor.specialty ? ` - ${doctor.specialty}` : ""}
                            </option>
                          ))
                        )}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label>Reason for Visit *</Label>
                      <Select
                        value={formData.reason}
                        onValueChange={(value) =>
                          setFormData({ ...formData, reason: value })
                        }
                        required
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select reason" />
                        </SelectTrigger>
                        <SelectContent>
                          {reasons.map((reason) => (
                            <SelectItem key={reason} value={reason}>
                              {reason}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="appointmentDate">Preferred Date *</Label>
                      <Input
                        id="appointmentDate"
                        type="date"
                        value={formData.appointmentDate}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            appointmentDate: e.target.value,
                          })
                        }
                        required
                        min={new Date().toISOString().split("T")[0]}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Preferred Time *</Label>
                      <Select
                        value={formData.appointmentTime}
                        onValueChange={(value) =>
                          setFormData({ ...formData, appointmentTime: value })
                        }
                        required
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select time" />
                        </SelectTrigger>
                        <SelectContent>
                          {timeSlots.map((time) => (
                            <SelectItem key={time} value={time}>
                              {time}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2 mt-4">
                    <Label htmlFor="notes">Additional Notes (Optional)</Label>
                    <Input
                      id="notes"
                      value={formData.notes}
                      onChange={(e) =>
                        setFormData({ ...formData, notes: e.target.value })
                      }
                      placeholder="Any specific concerns or requests..."
                    />
                  </div>
                </div>

                <div className="bg-teal-50 p-4 rounded-lg">
                  <p className="text-sm text-teal-800">
                    <Info className="w-4 h-4 inline mr-2" />
                    By submitting this form, you agree to our appointment
                    policies. We'll send a confirmation to your email once your
                    appointment is confirmed.
                  </p>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-teal-600 hover:bg-teal-700"
                  disabled={loading}
                >
                  {loading ? (
                    <>Processing...</>
                  ) : (
                    <>
                      <Calendar className="w-5 h-5 mr-2" />
                      Request Appointment
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
