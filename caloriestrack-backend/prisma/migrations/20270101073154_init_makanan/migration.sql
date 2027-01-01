-- CreateTable
CREATE TABLE "Makanan" (
    "id" SERIAL NOT NULL,
    "nama" TEXT NOT NULL,
    "kalori" INTEGER NOT NULL,
    "protein" DOUBLE PRECISION NOT NULL,
    "karbo" DOUBLE PRECISION NOT NULL,
    "lemak" DOUBLE PRECISION NOT NULL,
    "waktuMakan" TEXT NOT NULL,
    "tanggal" TEXT NOT NULL,
    "sehat" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Makanan_pkey" PRIMARY KEY ("id")
);
