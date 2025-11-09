import { PrismaClient } from "@prisma/client";
import { nanoid } from "nanoid";
import { hash } from "bcrypt";
import { saltRounds } from "@/constants";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const usernameCount = await prisma.auth.count({
      where: {
        OR: [
          {
            username: body.username,
            email: body.email,
          },
        ],
      },
    });

    if (usernameCount === 0) {
      hash(body.password, saltRounds, async function (err, hash) {
        // Store hash in your password DB.
        const userData = await prisma.auth.create({
          data: {
            id_auth: nanoid(8),
            username: body.username,
            email: body.email,
            password: hash,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            users: {
              create: {
                id_user: nanoid(8),
                fullname: body.fullname,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString(),
              },
            },
          },
        });
      });
      prisma.$disconnect();
      return NextResponse.json(
        { message: "success" },
        {
          status: 201,
        }
      );
    } else {
      prisma.$disconnect();
      return NextResponse.json(
        { message: "username atau email Sudah Terdaftar" },
        {
          status: 400,
        }
      );
    }
  } catch (err) {
    prisma.$disconnect();
    return NextResponse.json(
      { message: "Server Error" },
      {
        status: 500,
      }
    );
  }
}
