import { PrismaClient, Role, QuestionType, Difficulty } from '@prisma/client'
import * as bcrypt from 'bcrypt'

const prisma = new PrismaClient()

// Seed Data
const STUDENTS = [
  { id: 'LX001', name: 'بنين ديار رحيم صفر' },
  { id: 'LX002', name: 'حسين علي دوشان كاظم' },
  { id: 'LX003', name: 'داليا كريم ليلو منصور' },
  { id: 'LX004', name: 'رقيه اثير احمد مطلق' },
  { id: 'LX005', name: 'ريتاج هيثم خلف يوسف' },
  { id: 'LX006', name: 'زهراء ابراهيم مهدي خضير' },
  { id: 'LX007', name: 'زهراء محمد سريح عبد الحسن' },
  { id: 'LX008', name: 'سبأ محمد صبري سلطان' },
  { id: 'LX009', name: 'ضحى حيدر كمال جوده' },
  { id: 'LX010', name: 'علي جمال خلف فعيل' },
  { id: 'LX011', name: 'علياء عارف عبد كمال قاسم' },
  { id: 'LX012', name: 'فاطمة سعد كريم فالح' },
  { id: 'LX013', name: 'فاطمة عبود نوري صالح' },
  { id: 'LX014', name: 'كوثر علي جاسم احمد' },
  { id: 'LX015', name: 'معصومة عبد الحسين جبار عبدالله' },
  { id: 'LX016', name: 'منتظر حميد عذاب ضاحي' },
  { id: 'LX017', name: 'نبأ جاسم رحمه شايع' },
  { id: 'LX018', name: 'نورالحسن باسم عبدالرزاق حسين' },
  { id: 'LX019', name: 'يوسف ميثاق طالب عجيل' },
]

const SUBJECTS = [
  { code: 'CS101', nameAr: 'أساسيات البرمجة', nameEn: 'Prog. Fundamentals', color: 'bg-blue-500' },
  { code: 'MATH101', nameAr: 'الرياضيات', nameEn: 'Mathematics', color: 'bg-green-500' },
  { code: 'STAT101', nameAr: 'الإحصاء والاحتمالات', nameEn: 'Prob & Stat', color: 'bg-yellow-500' },
  { code: 'AI101', nameAr: 'مبادئ الذكاء الاصطناعي', nameEn: 'AI Principles', color: 'bg-purple-500' },
  { code: 'HR101', nameAr: 'الديمقراطية وحقوق الإنسان', nameEn: 'Democracy & Human Rights', color: 'bg-red-500' },
]

async function main() {
  console.log('Start seeding ...')

  // 1. Create Admin (Doctor)
  const doctorPassword = await bcrypt.hash('admin123', 10)
  const doctor = await prisma.user.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      username: 'admin',
      name: 'Dr. Husam Salah Mahdi',
      passwordHash: doctorPassword,
      role: Role.ADMIN,
    },
  })
  console.log(`Created admin: ${doctor.name}`)

  // 2. Create Subjects
  for (const s of SUBJECTS) {
    await prisma.subject.upsert({
      where: { code: s.code },
      update: {},
      create: {
        code: s.code,
        nameAr: s.nameAr,
        nameEn: s.nameEn,
        color: s.color,
      },
    })
  }

  // 3. Create Students
  const defaultPassword = await bcrypt.hash('student123', 10) // Default password
  
  for (const s of STUDENTS) {
    // Check if user exists
    const user = await prisma.user.upsert({
      where: { username: s.id },
      update: {},
      create: {
        username: s.id,
        name: s.name,
        passwordHash: defaultPassword,
        role: Role.STUDENT,
        studentProfile: {
           create: {
             academicId: s.id,
             qrCodeData: await bcrypt.hash(s.id + 'SECRET', 10), // Initial QR secret
           }
        }
      },
    })
    console.log(`Upserted student: ${s.id}`)
  }
  
  console.log('Seeding finished.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
