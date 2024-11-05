-- CreateTable
CREATE TABLE "InfrenchBecome" (
    "id" TEXT NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "email" VARCHAR(255) NOT NULL,

    CONSTRAINT "InfrenchBecome_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "InfrenchBecome_email_key" ON "InfrenchBecome"("email");
