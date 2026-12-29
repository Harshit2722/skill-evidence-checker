/*
  Warnings:

  - The `status` column on the `Assessment` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - A unique constraint covering the columns `[githubRepoId]` on the table `Repository` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `githubRepoId` to the `Repository` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "AssessmentStatus" AS ENUM ('NOT_STARTED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED');

-- AlterTable
ALTER TABLE "Assessment" DROP COLUMN "status",
ADD COLUMN     "status" "AssessmentStatus" NOT NULL DEFAULT 'NOT_STARTED';

-- AlterTable
ALTER TABLE "Repository" ADD COLUMN     "githubRepoId" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Repository_githubRepoId_key" ON "Repository"("githubRepoId");
