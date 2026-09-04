/*
  Warnings:

  - You are about to drop the column `price` on the `services` table. All the data in the column will be lost.
  - Added the required column `price` to the `provider_services` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "provider_services" ADD COLUMN     "price" DECIMAL(10,2) NOT NULL;

-- AlterTable
ALTER TABLE "services" DROP COLUMN "price";
