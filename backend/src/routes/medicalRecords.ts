import { Router } from 'express';
import prisma from '../lib/prisma';

const router = Router();

// Get all medical records
router.get('/', async (req, res) => {
  try {
    const { patientId } = req.query;
    const where: any = {};
    if (patientId) where.patientId = patientId;

    const records = await prisma.medicalRecord.findMany({
      where,
      include: {
        patient: { select: { id: true, firstName: true, lastName: true } }
      },
      orderBy: { recordDate: 'desc' }
    });
    res.json(records);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch medical records' });
  }
});

// Get medical record by ID
router.get('/:id', async (req, res) => {
  try {
    const record = await prisma.medicalRecord.findUnique({
      where: { id: req.params.id },
      include: {
        patient: true
      }
    });
    if (!record) {
      return res.status(404).json({ error: 'Medical record not found' });
    }
    res.json(record);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch medical record' });
  }
});

// Create medical record
router.post('/', async (req, res) => {
  try {
    const record = await prisma.medicalRecord.create({
      data: req.body
    });
    res.status(201).json(record);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create medical record' });
  }
});

// Update medical record
router.put('/:id', async (req, res) => {
  try {
    const record = await prisma.medicalRecord.update({
      where: { id: req.params.id },
      data: req.body
    });
    res.json(record);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update medical record' });
  }
});

// Delete medical record
router.delete('/:id', async (req, res) => {
  try {
    await prisma.medicalRecord.delete({
      where: { id: req.params.id }
    });
    res.json({ message: 'Medical record deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete medical record' });
  }
});

export default router;
