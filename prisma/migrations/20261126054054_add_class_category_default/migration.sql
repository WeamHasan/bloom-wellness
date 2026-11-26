-- CreateEnum
CREATE TYPE "ClassCategory" AS ENUM ('YOGA', 'PILATES', 'FITNESS');

-- AlterTable
ALTER TABLE "Class" ADD COLUMN     "category" "ClassCategory" NOT NULL DEFAULT 'YOGA';
