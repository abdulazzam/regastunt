import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";
import { comparehash } from "@/helper/bcryptHelper";
import { sign } from "jsonwebtoken";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const userData = await prisma.auth.findFirst({
      where: {
        OR: [
          {
            email: body.email,
          },
          {
            username: body.email,
          },
        ],
      },
      include: {
        users: {
          select:{
            id_user: true
          }
        }
      }
    });

    const resultCompare = await comparehash(
      body.password,
      userData?.password || ""
    );

    if (resultCompare) {
      const token = sign(
        {
          userId: userData?.id_auth,
          email: userData?.email,
          username: userData?.username,
        },
        process.env.SECRET_KEY || "secret-keys"
      );

      prisma.$disconnect();

      return NextResponse.json(
        { message: "Berhasil Masuk", token, userId: userData?.users[0].id_user },
        {
          status: 200,
        }
      );
    }

    prisma.$disconnect();

    return NextResponse.json(
      { message: "Username/Email atau Password salah" },
      {
        status: 400,
      }
    );
  } catch (err) {
    prisma.$disconnect();
    return NextResponse.json(
      { message: "Username/Email atau Password salah" },
      {
        status: 500,
      }
    );
  }
}
