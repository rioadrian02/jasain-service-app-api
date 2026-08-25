-- AlterEnum
ALTER TYPE "OrderStatus" ADD VALUE 'delivery';

-- CreateTable
CREATE TABLE "authentications" (
    "id" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "user_id" VARCHAR(256) NOT NULL,

    CONSTRAINT "authentications_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "authentications_token_key" ON "authentications"("token");

-- CreateIndex
CREATE UNIQUE INDEX "authentications_user_id_key" ON "authentications"("user_id");

-- AddForeignKey
ALTER TABLE "authentications" ADD CONSTRAINT "authentications_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
