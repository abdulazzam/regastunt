import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET(req: Request) {
  try {
    prisma.$disconnect();
    return NextResponse.json({}, {
      status: 200,
    });
  } catch (err) {
    prisma.$disconnect();
    return NextResponse.json(
      {},
      {
        status: 500,
      }
    );
  }
}
