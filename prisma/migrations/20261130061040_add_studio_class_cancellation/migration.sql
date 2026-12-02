-- AlterEnum
ALTER TYPE "BookingStatus" ADD VALUE 'CANCELLED_BY_STUDIO';

-- AlterTable
ALTER TABLE "Class" ADD COLUMN     "cancelledAt" TIMESTAMP(3);
