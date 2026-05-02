import prisma from '../src/lib/prisma';

async function main() {
  console.log('Seeding database...');

  // Create a user for the doctor
  const user = await prisma.user.create({
    data: {
      email: 'dr.halima@haqhomo.com',
      password: 'password123', // In production, hash this!
      role: 'DOCTOR',
    },
  });

  console.log('Created user:', user.id);

  // Create a doctor
  const doctor = await prisma.doctor.create({
    data: {
      userId: user.id,
      firstName: 'Halima',
      lastName: 'Haqin',
      specialty: 'General Medicine',
      phone: '+123 456 7890',
      email: 'dr.halima@haqhomo.com',
      licenseNo: 'MED-2024-001',
    },
  });

  console.log('Created doctor:', doctor);

  // Create a sample patient
  const patient = await prisma.patient.create({
    data: {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phone: '+123 456 7891',
      dateOfBirth: new Date('1990-01-01'),
      gender: 'MALE',
      address: '123 Main St, City',
      bloodType: 'A+',
    },
  });

  console.log('Created patient:', patient);

  // Create a sample appointment
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(10, 0, 0, 0);

  const appointment = await prisma.appointment.create({
    data: {
      patientId: patient.id,
      doctorId: doctor.id,
      date: tomorrow,
      status: 'SCHEDULED',
      duration: 30,
      notes: 'Annual checkup',
    },
  });

  console.log('Created appointment:', appointment);

  console.log('Seeding completed!');
}

main()
  .catch((e) => {
    console.error('Error seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
