import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();
type TProps = {
  params: {
    userId: string;
  };
};

export async function GET(req: Request, { params }: TProps) {
  const { userId } = params;

  try {
    const userData = await prisma.users.findFirst({
      where: {
        id_user: userId,
      },
    });

    prisma.$disconnect();
    return NextResponse.json(userData, {
      status: 200,
    });
  } catch (err) {
    console.log(err)
    prisma.$disconnect();
    return NextResponse.json(
      { message: err },
      {
        status: 500,
      }
    );
  }
}

export async function PUT(req: Request, { params }: TProps) {
  const { userId } = params;

  try {
    const body = await req.json()
    const userData = await prisma.users.update({
      data: body,
      where: {
        id_user: userId,
      },
    });

    prisma.$disconnect();
    return NextResponse.json(userData, {
      status: 200,
    });
  } catch (err) {
    console.log(err)
    prisma.$disconnect();
    return NextResponse.json(
      { message: err },
      {
        status: 500,
      }
    );
  }
}
