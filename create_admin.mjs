import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const adminEmail = 'admin@trackcodex.com';
  let user = await prisma.user.findUnique({ where: { email: adminEmail } });
  
  if (!user) {
    console.log('Admin user not found, creating one...');
    const hashedPassword = await bcrypt.hash('admin123', 10);
    user = await prisma.user.create({
      data: {
        id: 'admin-id-12345',
        email: adminEmail,
        password: hashedPassword,
        name: 'Admin User',
        role: 'ADMIN',
      }
    });
    console.log('Created user:', user.email);
  } else {
    console.log('Admin user already exists. Updating password to admin123...');
    const hashedPassword = await bcrypt.hash('admin123', 10);
    user = await prisma.user.update({
      where: { email: adminEmail },
      data: { password: hashedPassword, role: 'ADMIN' },
    });
    console.log('Updated user password');
  }
}

main().catch(console.error).finally(() => prisma.$disconnect());
