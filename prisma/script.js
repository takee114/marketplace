const {
  PrismaClient,

  CarStatus,
} = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  // Create Users

  // Create Car
  const car = await prisma.car.create({
    data: {
      make: "BMW",
      model: "Corolla",
      year: 2022,
      price: 23000.0,
      mileage: 12000,
      color: "Red",
      fuelType: "Petrol",
      transmission: "Automatic",
      bodyType: "Sedan",
      seats: 5,
      description: "Comfortable and fuel-efficient.",
      images: ["/2.webp"],
      status: CarStatus.AVAILABLE,
      featured: true,
    },
  });




  console.log("✅ Seed completed");
}

main()
  .catch((e) => {
    console.error("❌ Error during seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
