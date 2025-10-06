-- DropForeignKey
ALTER TABLE "TestDriveBooking" DROP CONSTRAINT "TestDriveBooking_carId_fkey";

-- AlterTable
ALTER TABLE "DealershipInfo" ALTER COLUMN "name" SET DEFAULT 'Gode and Million',
ALTER COLUMN "address" SET DEFAULT 'Bole Rwanda',
ALTER COLUMN "phone" SET DEFAULT '0911202065',
ALTER COLUMN "email" SET DEFAULT 'info@godeandmillion.com';

-- AddForeignKey
ALTER TABLE "TestDriveBooking" ADD CONSTRAINT "TestDriveBooking_carId_fkey" FOREIGN KEY ("carId") REFERENCES "Car"("id") ON DELETE CASCADE ON UPDATE CASCADE;
