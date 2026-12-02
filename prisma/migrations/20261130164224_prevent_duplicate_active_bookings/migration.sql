/*
  Warnings:

  - A unique constraint covering the columns `[userId,classId]` on the table `Booking` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Booking_one_active_per_user_class_key" ON "Booking"("userId", "classId") WHERE (status IN ('BOOKED', 'ATTENDED', 'NO_SHOW'));
