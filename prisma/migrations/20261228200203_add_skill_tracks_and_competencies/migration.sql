-- CreateTable
CREATE TABLE "SkillTrack" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SkillTrack_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Competency" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "skillTrackId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Competency_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "SkillTrack_name_key" ON "SkillTrack"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Competency_skillTrackId_name_key" ON "Competency"("skillTrackId", "name");

-- AddForeignKey
ALTER TABLE "Competency" ADD CONSTRAINT "Competency_skillTrackId_fkey" FOREIGN KEY ("skillTrackId") REFERENCES "SkillTrack"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
