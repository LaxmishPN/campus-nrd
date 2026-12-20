import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient, Role } from '../src/generated/prisma/client';
import * as bcrypt from 'bcryptjs';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

// DEVELOPMENT ONLY. Never use these passwords outside your laptop.
const DEV_PASSWORD = 'Campus@123';

async function main() {
  const passwordHash = await bcrypt.hash(DEV_PASSWORD, 12);

  const college = await prisma.college.upsert({
    where: { code: 'NRD' },
    update: {},
    create: { name: 'CampusNRD Demo College', code: 'NRD' },
  });

  for (const d of [
    { code: 'CSE', name: 'Computer Science and Engineering' },
    { code: 'ISE', name: 'Information Science and Engineering' },
    { code: 'ECE', name: 'Electronics and Communication Engineering' },
  ]) {
    await prisma.department.upsert({
      where: { collegeId_code: { collegeId: college.id, code: d.code } },
      update: {},
      create: { collegeId: college.id, ...d },
    });
  }

  const users = [
    { loginId: 'admin', role: Role.ADMIN, fullName: 'System Admin', email: 'admin@example.com' },
    { loginId: 'principal', role: Role.PRINCIPAL, fullName: 'Demo Principal', email: 'principal@example.com' },
    { loginId: 'hod.cse', role: Role.HOD, fullName: 'Demo HOD (CSE)', email: 'hod.cse@example.com' },
    { loginId: 'teacher.cse1', role: Role.TEACHER, fullName: 'Demo Teacher (CSE)', email: 'teacher.cse1@example.com' },
    { loginId: '1NR22CS001', role: Role.STUDENT, fullName: 'Demo Student', email: 'student1@example.com' },
  ];

  for (const u of users) {
    await prisma.user.upsert({
      where: { loginId: u.loginId },
      update: {},
      create: { ...u, collegeId: college.id, passwordHash, mustChangePassword: false },
    });
  }

  console.log('Seed complete: 1 college, 3 departments, 5 users.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
