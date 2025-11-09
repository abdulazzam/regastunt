import { PrismaClient } from "@prisma/client";
import { nanoid } from "nanoid";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, phone, message } = body

    const feedbacks = await prisma.feedback.create({
      data: {
        id_feedback: nanoid(16),
        fullname: name,
        message: message,
        phone: phone
      }
    })

    prisma.$disconnect();
    return NextResponse.json(
      phone,
      {
        status: 200,
      }
    );
  } catch (err) {
    console.log(err);

    prisma.$disconnect();
    return NextResponse.json(
      {},
      {
        status: 500,
      }
    );
  }
}
