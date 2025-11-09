import { PrismaClient } from "@prisma/client";
import { nanoid } from "nanoid";
import { NextRequest, NextResponse } from "next/server";

const prisma = new PrismaClient();
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { idUser, question, answer } = body;

    await prisma.user_quiz_answer.deleteMany({
      where: {
        AND: [
          { id_quiz: question },
          { id_user: idUser },
        ],
      },
    });

    const quizess_answer = await prisma.user_quiz_answer.create({
      data: {
        id_user_answer: nanoid(16),
        id_quiz: question,
        id_user: idUser,
        type: "POST",
        id_quiz_answer: answer,
      },
    });

    prisma.$disconnect();
    return NextResponse.json(quizess_answer, {
      status: 200,
    });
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
