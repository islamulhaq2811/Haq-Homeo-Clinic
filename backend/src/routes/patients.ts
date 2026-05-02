import { Router } from 'express';
import prisma from '../lib/prisma';

const router = Router();

// Get all patients
router.get('/', async (req, res) => {
  try {
    const patients = await prisma.patient.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(patients);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch patients' });
  }
});

// Get patient by ID
router.get('/:id', async (req, res) => {
  try {
    const patient = await prisma.patient.findUnique({
      where: { id: req.params.id },
      include: {
        appointments: {
          include: { doctor: true }
        },
        medicalRecords: {
          orderBy: { recordDate: 'desc' }
        }
      }
    });
    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }
    res.json(patient);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch patient' });
  }
});

// Create patient
router.post('/', async (req, res) => {
  try {
    const patient = await prisma.patient.create({
      data: req.body
    });
    res.status(201).json(patient);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create patient' });
  }
});

// Update patient
router.put('/:id', async (req, res) => {
  try {
    const patient = await prisma.patient.update({
      where: { id: req.params.id },
      data: req.body
    });
    res.json(patient);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update patient' });
  }
});

// Delete patient
router.delete('/:id', async (req, res) => {
  try {
    await prisma.patient.delete({
      where: { id: req.params.id }
    });
    res.json({ message: 'Patient deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete patient' });
  }
});

// Search patients
router.get('/search/:query', async (req, res) => {
  try {
    const patients = await prisma.patient.findMany({
      where: {
        OR: [
          { firstName: { contains: req.params.query } },
          { lastName: { contains: req.params.query } },
          { phone: { contains: req.params.query } },
          { email: { contains: req.params.query } }
        ]
      }
    });
    res.json(patients);
  } catch (error) {
    res.status(500).json({ error: 'Failed to search patients' });
  }
});

export default router;
