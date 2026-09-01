/*
  Warnings:

  - You are about to drop the column `tokenVersion` on the `users` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "users" DROP COLUMN "tokenVersion",
ADD COLUMN     "token_version" INTEGER NOT NULL DEFAULT 0;
