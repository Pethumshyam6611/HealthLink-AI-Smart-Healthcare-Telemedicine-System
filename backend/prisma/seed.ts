import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@healthlink.ai' },
    update: {},
    create: {
      email: 'admin@healthlink.ai',
      password: adminPassword,
      name: 'System Admin',
      role: 'admin',
      isEmailVerified: true,
    },
  });

  // Create sample doctor
  const doctorPassword = await bcrypt.hash('doctor123', 12);
  const doctor = await prisma.user.upsert({
    where: { email: 'doctor@healthlink.ai' },
    update: {},
    create: {
      email: 'doctor@healthlink.ai',
      password: doctorPassword,
      name: 'Dr. Sarah Johnson',
      role: 'doctor',
      isEmailVerified: true,
      phone: '+1234567890',
      doctorProfile: {
        create: {
          specialization: 'General Medicine',
          qualifications: JSON.stringify(['MBBS', 'MD']),
          experience: 10,
          license: 'MED-12345',
          bio: 'Experienced general physician with 10 years of practice',
          consultationFee: 50.0,
          rating: 4.8,
          reviewCount: 120,
        },
      },
    },
  });

  // Create sample patient
  const patientPassword = await bcrypt.hash('patient123', 12);
  const patient = await prisma.user.upsert({
    where: { email: 'patient@healthlink.ai' },
    update: {},
    create: {
      email: 'patient@healthlink.ai',
      password: patientPassword,
      name: 'John Doe',
      role: 'patient',
      isEmailVerified: true,
      phone: '+1987654321',
      patientProfile: {
        create: {
          bloodType: 'O+',
          allergies: JSON.stringify(['Peanuts', 'Penicillin']),
          emergencyContact: 'Jane Doe',
          emergencyPhone: '+1122334455',
        },
      },
    },
  });

  // Create sample emergency contacts
  await prisma.emergencyContact.createMany({
    data: [
      {
        name: 'City General Hospital',
        type: 'hospital',
        latitude: 40.7128,
        longitude: -74.006,
        phone: '+1555-HOSPITAL',
        address: '123 Main St, New York, NY 10001',
      },
      {
        name: 'Emergency Ambulance Service',
        type: 'ambulance',
        latitude: 40.7128,
        longitude: -74.006,
        phone: '911',
        address: 'Citywide Service',
      },
    ],
  });

  console.log('✅ Database seeded successfully!');
  console.log('\n📝 Test Credentials:');
  console.log('Admin: admin@healthlink.ai / admin123');
  console.log('Doctor: doctor@healthlink.ai / doctor123');
  console.log('Patient: patient@healthlink.ai / patient123');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
