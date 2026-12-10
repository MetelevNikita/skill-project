-- CreateEnum
CREATE TYPE "RequestStatus" AS ENUM ('NEW', 'IN_REVIEW', 'APPROVED', 'REJECTED', 'DONE');

-- CreateTable
CREATE TABLE "User" (
    "id" SERIAL NOT NULL,
    "fio" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "telegramId" TEXT NOT NULL,
    "password" TEXT NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Courses" (
    "id" SERIAL NOT NULL,
    "department" TEXT,
    "company" TEXT,
    "courseName" TEXT NOT NULL,
    "courseGoal" TEXT,
    "duration" TEXT,
    "frequency" TEXT,
    "employeesCount" INTEGER,
    "employeesCategory" TEXT,
    "economicEffect" TEXT,
    "curator" TEXT,
    "desiredDeadline" TIMESTAMP(3),
    "status" "RequestStatus" NOT NULL DEFAULT 'NEW',
    "authorId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Courses_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE INDEX "Courses_authorId_idx" ON "Courses"("authorId");

-- CreateIndex
CREATE INDEX "Courses_status_idx" ON "Courses"("status");

-- CreateIndex
CREATE INDEX "Courses_company_idx" ON "Courses"("company");

-- AddForeignKey
ALTER TABLE "Courses" ADD CONSTRAINT "Courses_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
