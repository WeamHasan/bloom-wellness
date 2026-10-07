/*
  Warnings:

  - A unique constraint covering the columns `[title,startTime]` on the table `Class` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[name]` on the table `Package` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Class_title_startTime_key" ON "Class"("title", "startTime");

-- CreateIndex
CREATE UNIQUE INDEX "Package_name_key" ON "Package"("name");
