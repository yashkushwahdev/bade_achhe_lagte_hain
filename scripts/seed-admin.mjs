import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { randomUUID } from "crypto";

const prisma = new PrismaClient();

async function main() {
  const email = "admin@trackcodex.com";
  const password = "Admin@123";
  const hashedPassword = await bcrypt.hash(password, 12);

  // Check if admin already exists
  const existing = await prisma.user.findUnique({ where: { email } });

  if (existing) {
    // Just update role and password
    await prisma.user.update({
      where: { email },
      data: { role: "admin", password: hashedPassword },
    });
    console.log(`✅ Updated existing user ${email} to admin role.`);
  } else {
    await prisma.user.create({
      data: {
        id: randomUUID(),
        email,
        username: "trackcodex_admin",
        name: "TrackCodex Admin",
        password: hashedPassword,
        role: "admin",
        emailVerified: true,
        updatedAt: new Date(),
      },
    });
    console.log(`✅ Created admin user: ${email}`);
  }

  console.log("\n🔑 Login credentials:");
  console.log(`   Email:    ${email}`);
  console.log(`   Password: ${password}`);
}

main()
  .catch((e) => {
    console.error("❌ Error:", e.message);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
