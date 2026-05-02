# Clinic Management System

A comprehensive clinic management system for managing patients, appointments, doctors, and medical records.

## Project Structure

```
clinic managment/
├── frontend/          # Next.js 14 + TypeScript + Tailwind CSS + shadcn/ui
├── backend/           # Express.js + TypeScript + Prisma + SQLite
└── CLAUDE.md         # This file
```

## Technology Stack

- **Frontend**: Next.js 14 with App Router, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Express.js, TypeScript, Prisma ORM
- **Database**: SQLite (development) - can be changed to PostgreSQL for production
- **Icons**: Lucide React

## Features

- **Dashboard**: Overview with statistics and today's appointments
- **Patient Management**: Add, edit, delete patients with full details
- **Doctor Management**: Manage doctors and their specialties
- **Appointment Scheduling**: Book appointments with doctors
- **Medical Records**: Store diagnoses, treatments, and prescriptions
- **Settings**: Clinic configuration

## Quick Start

### 1. Start the Backend Server

```bash
cd backend
npm run dev
```

Backend will run on `http://localhost:5000`

### 2. Start the Frontend Server

Open a new terminal:

```bash
cd frontend
npm run dev
```

Frontend will run on `http://localhost:3000`

### 3. Access the Application

Open your browser and navigate to `http://localhost:3000`

## API Endpoints

### Patients
- `GET /api/patients` - List all patients
- `POST /api/patients` - Create patient
- `PUT /api/patients/:id` - Update patient
- `DELETE /api/patients/:id` - Delete patient

### Doctors
- `GET /api/doctors` - List all doctors
- `POST /api/doctors` - Create doctor
- `PUT /api/doctors/:id` - Update doctor
- `DELETE /api/doctors/:id` - Delete doctor

### Appointments
- `GET /api/appointments` - List all appointments
- `GET /api/appointments/today/all` - Today's appointments
- `POST /api/appointments` - Create appointment
- `PUT /api/appointments/:id` - Update appointment
- `DELETE /api/appointments/:id` - Delete appointment

### Medical Records
- `GET /api/medical-records` - List all records
- `POST /api/medical-records` - Create record
- `PUT /api/medical-records/:id` - Update record
- `DELETE /api/medical-records/:id` - Delete record

## Database Schema

### Tables
- **User**: Admin/Doctor/Staff accounts
- **Doctor**: Doctor profiles with specialty
- **Patient**: Patient information with medical details
- **Appointment**: Scheduled appointments linking patients and doctors
- **MedicalRecord**: Patient diagnoses, treatments, prescriptions

## Development Commands

### Backend
```bash
cd backend
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npx prisma studio    # Open Prisma database GUI
npx prisma migrate dev  # Create new migration
```

### Frontend
```bash
cd frontend
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
```

## Configuration

### Backend Environment Variables (.env)
```env
PORT=5000
DATABASE_URL="file:./dev.db"
JWT_SECRET=your-secret-key
FRONTEND_URL=http://localhost:3000
```

### Frontend Environment Variables (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## Notes

- The database (SQLite) is stored in `backend/dev.db`
- Demo data can be added via Prisma Studio (`npx prisma studio`)
- For production, switch to PostgreSQL by changing the provider in `prisma/schema.prisma`
