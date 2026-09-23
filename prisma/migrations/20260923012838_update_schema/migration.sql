/*
  Warnings:

  - You are about to drop the column `ordered_at` on the `orders` table. All the data in the column will be lost.
  - You are about to drop the column `categoryId` on the `services` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[provider_id,service_id]` on the table `provider_services` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `commission_rate` to the `categories` table without a default value. This is not possible if the table is not empty.
  - Added the required column `fulfillment_type` to the `categories` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pricing_type` to the `categories` table without a default value. This is not possible if the table is not empty.
  - Added the required column `commission_amount` to the `orders` table without a default value. This is not possible if the table is not empty.
  - Added the required column `commission_rate` to the `orders` table without a default value. This is not possible if the table is not empty.
  - Added the required column `fulfillment_type` to the `orders` table without a default value. This is not possible if the table is not empty.
  - Added the required column `latitude` to the `orders` table without a default value. This is not possible if the table is not empty.
  - Added the required column `longitude` to the `orders` table without a default value. This is not possible if the table is not empty.
  - Added the required column `order_type` to the `orders` table without a default value. This is not possible if the table is not empty.
  - Added the required column `provider_earning` to the `orders` table without a default value. This is not possible if the table is not empty.
  - Added the required column `address` to the `providers` table without a default value. This is not possible if the table is not empty.
  - Added the required column `latitude` to the `providers` table without a default value. This is not possible if the table is not empty.
  - Added the required column `longitude` to the `providers` table without a default value. This is not possible if the table is not empty.
  - Added the required column `service_radius_km` to the `providers` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "PricingType" AS ENUM ('fixed', 'quote_based');

-- CreateEnum
CREATE TYPE "FulfillmentType" AS ENUM ('on_site', 'pickup_delivery');

-- CreateEnum
CREATE TYPE "OrderType" AS ENUM ('instant', 'scheduled');

-- CreateEnum
CREATE TYPE "PaymentStatus" AS ENUM ('unpaid', 'paid', 'refunded', 'failed');

-- CreateEnum
CREATE TYPE "PaymentGatewayStatus" AS ENUM ('pending', 'success', 'failed', 'expired', 'refunded');

-- DropForeignKey
ALTER TABLE "services" DROP CONSTRAINT "services_categoryId_fkey";

-- AlterTable
ALTER TABLE "categories" ADD COLUMN     "commission_rate" DECIMAL(5,2) NOT NULL,
ADD COLUMN     "fulfillment_type" "FulfillmentType" NOT NULL,
ADD COLUMN     "pricing_type" "PricingType" NOT NULL;

-- AlterTable
ALTER TABLE "orders" DROP COLUMN "ordered_at",
ADD COLUMN     "commission_amount" DECIMAL(10,2) NOT NULL,
ADD COLUMN     "commission_rate" DECIMAL(5,2) NOT NULL,
ADD COLUMN     "fulfillment_type" "FulfillmentType" NOT NULL,
ADD COLUMN     "latitude" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "longitude" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "order_type" "OrderType" NOT NULL,
ADD COLUMN     "payment_method" TEXT NOT NULL DEFAULT 'gateway',
ADD COLUMN     "payment_status" "PaymentStatus" NOT NULL DEFAULT 'unpaid',
ADD COLUMN     "provider_earning" DECIMAL(10,2) NOT NULL,
ALTER COLUMN "status" SET DEFAULT 'pending',
ALTER COLUMN "schedule_at" DROP NOT NULL;

-- AlterTable
ALTER TABLE "provider_services" ADD COLUMN     "is_active" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "providers" ADD COLUMN     "address" VARCHAR(500) NOT NULL,
ADD COLUMN     "latitude" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "longitude" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "rating_average" DECIMAL(2,1) NOT NULL DEFAULT 0,
ADD COLUMN     "rating_count" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "service_radius_km" DOUBLE PRECISION NOT NULL;

-- AlterTable
ALTER TABLE "services" DROP COLUMN "categoryId",
ADD COLUMN     "category_id" TEXT,
ADD COLUMN     "unit" VARCHAR(50);

-- CreateTable
CREATE TABLE "order_status_histories" (
    "id" TEXT NOT NULL,
    "order_id" TEXT NOT NULL,
    "status" "OrderStatus" NOT NULL,
    "changed_by_user_id" TEXT NOT NULL,
    "note" VARCHAR(500),
    "changed_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "order_status_histories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "payments" (
    "id" TEXT NOT NULL,
    "order_id" TEXT NOT NULL,
    "gateway_provider" VARCHAR(50) NOT NULL,
    "gateway_transaction_id" TEXT NOT NULL,
    "amount" DECIMAL(10,2) NOT NULL,
    "status" "PaymentGatewayStatus" NOT NULL DEFAULT 'pending',
    "payment_type" VARCHAR(50),
    "paid_at" TIMESTAMP(3),
    "raw_payload" JSONB,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "payments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "wallets" (
    "id" TEXT NOT NULL,
    "provider_id" TEXT NOT NULL,
    "balance" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "wallets_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "wallet_transactions" (
    "id" TEXT NOT NULL,
    "wallet_id" TEXT NOT NULL,
    "order_id" TEXT,
    "type" VARCHAR(10) NOT NULL,
    "amount" DECIMAL(10,2) NOT NULL,
    "balance_after" DECIMAL(12,2) NOT NULL,
    "description" VARCHAR(255),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "wallet_transactions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "reviews" (
    "id" TEXT NOT NULL,
    "order_id" TEXT NOT NULL,
    "customer_id" TEXT NOT NULL,
    "provider_id" TEXT NOT NULL,
    "rating" SMALLINT NOT NULL,
    "comment" VARCHAR(1000),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "reviews_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "payments_order_id_key" ON "payments"("order_id");

-- CreateIndex
CREATE UNIQUE INDEX "payments_gateway_transaction_id_key" ON "payments"("gateway_transaction_id");

-- CreateIndex
CREATE UNIQUE INDEX "wallets_provider_id_key" ON "wallets"("provider_id");

-- CreateIndex
CREATE UNIQUE INDEX "reviews_order_id_key" ON "reviews"("order_id");

-- CreateIndex
CREATE INDEX "orders_customer_id_idx" ON "orders"("customer_id");

-- CreateIndex
CREATE INDEX "orders_provider_id_idx" ON "orders"("provider_id");

-- CreateIndex
CREATE INDEX "orders_status_idx" ON "orders"("status");

-- CreateIndex
CREATE UNIQUE INDEX "provider_services_provider_id_service_id_key" ON "provider_services"("provider_id", "service_id");

-- CreateIndex
CREATE INDEX "providers_is_approved_is_open_idx" ON "providers"("is_approved", "is_open");

-- AddForeignKey
ALTER TABLE "services" ADD CONSTRAINT "services_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "categories"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order_status_histories" ADD CONSTRAINT "order_status_histories_order_id_fkey" FOREIGN KEY ("order_id") REFERENCES "orders"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payments" ADD CONSTRAINT "payments_order_id_fkey" FOREIGN KEY ("order_id") REFERENCES "orders"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "wallets" ADD CONSTRAINT "wallets_provider_id_fkey" FOREIGN KEY ("provider_id") REFERENCES "providers"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "wallet_transactions" ADD CONSTRAINT "wallet_transactions_wallet_id_fkey" FOREIGN KEY ("wallet_id") REFERENCES "wallets"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "wallet_transactions" ADD CONSTRAINT "wallet_transactions_order_id_fkey" FOREIGN KEY ("order_id") REFERENCES "orders"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "reviews" ADD CONSTRAINT "reviews_order_id_fkey" FOREIGN KEY ("order_id") REFERENCES "orders"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "reviews" ADD CONSTRAINT "reviews_customer_id_fkey" FOREIGN KEY ("customer_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
