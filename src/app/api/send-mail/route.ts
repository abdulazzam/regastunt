import { PrismaClient } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { hash } from "bcrypt";
import { nanoid } from "nanoid";

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, newPassword } = body;
    const hashedPassword = await hash(newPassword, 10);
    const otp = nanoid(4);

    // Konfigurasi transporter nodemailer
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.NODEMAILER_EMAIL, // Ganti dengan alamat email pengirim
        pass: process.env.NODEMAILER_PASSWORD, // Ganti dengan kata sandi email pengirim
      },
    });

    const mailOptions = {
      from: `Reset Password <${process.env.NODEMAILER_EMAIL}>`, // Ganti dengan alamat email pengirim
      to: email,
      subject: "Konfirmasi reset Password",
      html: `
      <h1>Kode OTP Anda: </h1>
      <h2>${otp}</h2>
      `,
    };

    // Kirim email
    await transporter
      .sendMail(mailOptions)
      .then(async (info: any) => {
        console.log(info);
        await prisma.forgot_password.create({
          data: {
            id_forgot_password: nanoid(16),
            newPassword: hashedPassword,
            otp,
            auth: {
              connect: {
                email,
              },
            },
          },
        });
      })
      .catch((err) => {
        console.log(err);
      });
    return NextResponse.json(
      {},
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      {},
      {
        status: 500,
      }
    );
  }
}
