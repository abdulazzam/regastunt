import { PrismaClient } from "@prisma/client";
import { nanoid } from "nanoid";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

type TProps = {
  params: {
    idCourse: string;
  };
};

export async function GET(req: Request, { params }: TProps) {
  try {
    const commentars = await prisma.commentar.findMany({
      orderBy: {
        created_at: 'desc'
      },
      take: 100,
      select: {
        id_comment: true,
        commentar: true,
        users: {
          select: {
            fullname: true,
          },
        },
      },
      where: {
        courses: {
          id_course: params.idCourse,
        },
      },
    });
    prisma.$disconnect();
    return NextResponse.json(commentars, {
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

export async function POST(req: Request, { params }: TProps) {
  try {
    const body = await req.json()
    const commentars = await prisma.commentar.create({
      data: {
        id_comment: nanoid(),
        id_course: params.idCourse,
        commentar: body.commentar,
        id_user: body.id_user,
      },
      select: {
        id_comment: true,
        commentar: true,
        users: {
          select: {
            fullname: true,
          },
        },
      },
    });

    prisma.$disconnect();
    return NextResponse.json(commentars, {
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
