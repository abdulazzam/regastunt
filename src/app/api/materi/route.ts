import { PrismaClient } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const prisma = new PrismaClient();

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const idUser = searchParams.get("idUser");

  const materi = await prisma.courses.findMany({
    include: {
      quiz: {
        include: {
          quiz_answer: true,
          user_quiz_answer: {
            include: {
              quiz_answer: true,
            },
            where: {
              id_user: idUser,
            },
          },
        },
      },
      status_course: {
        where: {
          id_user: idUser,
        },
      },
    },
  });

  prisma.$disconnect;
  return NextResponse.json(materi, {
    status: 200,
  });
}

export async function POST(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const idUser = searchParams.get("idUser");
    const body = await req.json();
    console.log(body);

    const materi = await prisma.courses.findMany({
      include: {
        quiz: {
          include: {
            quiz_answer: true,
            user_quiz_answer: {
              include: {
                quiz_answer: true,
              },
              where: {
                id_user: idUser,
              },
            },
          },
        },
        status_course: {
          where: {
            id_user: idUser,
          },
        },
      },
    });
    prisma.$disconnect;
    return NextResponse.json(materi, {
      status: 200,
    });
  } catch (err) {
    prisma.$disconnect;
    return NextResponse.json("ERR", {
      status: 200,
    });
  }
}
