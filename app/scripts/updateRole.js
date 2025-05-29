const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.findFirst({
    where: {
      email: "tekaligngetachew19@gmail.com",
    },
  });

  if (user) {
    console.log("✅ Found user:", user);
  } else {
    console.log("❌ User not found");
  }
}

main().finally(() => prisma.$disconnect());
