-- CreateEnum
CREATE TYPE "CreditReplacementReason" AS ENUM ('TIMELY_CANCELLATION', 'STUDIO_CANCELLATION');

-- AlterTable
ALTER TABLE "Credit"
ADD COLUMN "replacementForId" TEXT,
ADD COLUMN "replacementReason" "CreditReplacementReason";

-- CreateIndex
CREATE UNIQUE INDEX "Credit_replacementForId_key" ON "Credit"("replacementForId");

-- AddForeignKey
ALTER TABLE "Credit" ADD CONSTRAINT "Credit_replacementForId_fkey"
FOREIGN KEY ("replacementForId") REFERENCES "Credit"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
