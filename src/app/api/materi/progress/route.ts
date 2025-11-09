import { PrismaClient } from "@prisma/client";
import { nanoid } from "nanoid";
import { NextRequest, NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
  try {
    // const searchParams = req.nextUrl.searchParams;
    // const idUser = searchParams.get("idUser");
    // const idCourse = searchParams.get("idCourse");

    const body = await req.json()
    const {idUser, idCourse} = body

    const materiCount = await prisma.status_course.count({
      where: {
        AND: [{ id_user: idUser }, { id_course: idCourse }],
      },
    });

    if (!materiCount) {
      const materi = await prisma.status_course.create({
        data: {
          id_status_course: nanoid(16),
          id_user: idUser,
          status: "COMPLETED",
          id_course: idCourse,
        },
      });

      prisma.$disconnect;
      return NextResponse.json(materi, {
        status: 201,
      });
    }
    prisma.$disconnect;
    return NextResponse.json(
      {},
      {
        status: 200,
      }
    );
  } catch (err) {
    prisma.$disconnect;
    return NextResponse.json(
      {
        message: err,
      },
      {
        status: 500,
      }
    );
  }
}
