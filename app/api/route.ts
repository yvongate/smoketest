import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  const { name, email } = await req.json();
  const user = await prisma.infrenchBecome.create({
    data: {
      name,
      email,
    },
  });

  // Assurez-vous de retourner la réponse
  return NextResponse.json(user, { status: 200 });
}
