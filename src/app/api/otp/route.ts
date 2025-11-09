import { PrismaClient } from "@prisma/client";
import { nanoid } from "nanoid";
import { NextRequest, NextResponse } from "next/server";

const prisma = new PrismaClient();
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { otp } = body;

    const otpdb = await prisma.forgot_password.findFirst({
      where: {
        otp,
      },
      include: {
        auth: true
      }
    });

    if (!otpdb?.id_forgot_password) {
      prisma.$disconnect();
      return NextResponse.json(
        {},
        {
          status: 500,
        }
      );
    }

    const changedPassword = await prisma.auth.update({
      data: {
        password: otpdb.newPassword
      },
      where: {
        id_auth: otpdb?.id_auth as string
      }
    });

    if (changedPassword.id_auth) {
      await prisma.forgot_password.deleteMany({
        where: {
          otp
        }
      })
    }

    prisma.$disconnect();
    return NextResponse.json(changedPassword, {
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
