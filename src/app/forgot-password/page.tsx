"use client";

import { AuthLayouts } from "@/app/_components/layouts";
import { Button, Heading, TextInput } from "../_components/atoms";
import { AuthCard } from "../_components/molecules";
import { useFormik } from "formik";
import axios from "axios";
import { toast } from "react-toastify";
import { CiMail } from "react-icons/ci";
import { FaEye } from "react-icons/fa";
import { useState } from "react";
import { useRouter } from "next/navigation";

const RegisterPage = () => {
  const [isSend, setsend] = useState<boolean>(false);
  const [otp, setotp] = useState<string>("");
  const {push} = useRouter()
  const formik = useFormik({
    initialValues: {
      email: "",
      newPassword: "",
    },
    onSubmit: async (values) => {
      const { email, newPassword } = values;
      await axios
        .post("/api/send-mail", {
          email,
          newPassword,
        })
        .then(() => {
          toast.success("Silahkan cek email");
          setsend(true);
        })
        .catch(() => {
          toast.error("kesalahan");
        });
    },
  });

  return (
    <AuthLayouts>
      <AuthCard>
        <Heading level={4} className="font-bold">
          Forgot Password
        </Heading>
        {isSend ? (
          <form onSubmit={async (e) => {
            e.preventDefault()
            await axios.post('api/otp', {
              otp,
            }).then(() => {
              toast.success("Berhasil ubah Password")
              push('/auth/login')
            }).catch(() => {
              toast.error('Kesalahan')
            })
          }}>
            <TextInput
              fullWidth
              placeholder="Masukkan OTP"
              name="otp"
              type="text"
              icon={<FaEye size={24} />}
              iconPosition="right"
              onChange={({ target }) => setotp(target.value)}
              value={otp}
            />
          </form>
        ) : (
          <form onSubmit={formik.handleSubmit} className="flex flex-col gap-6">
            <TextInput
              fullWidth
              placeholder="Masukkan Email Terdaftar"
              name="email"
              type="email"
              icon={<CiMail size={24} />}
              iconPosition="right"
              onChange={formik.handleChange}
              value={formik.values.email}
            />
            <TextInput
              fullWidth
              placeholder="Masukkan Password Baru"
              name="newPassword"
              type="password"
              icon={<FaEye size={24} />}
              iconPosition="right"
              onChange={formik.handleChange}
              value={formik.values.newPassword}
            />

            <Button
              fullWidth
              type="submit"
              className="bg-gray-900 text-gray-100 flex justify-center"
            >
              Kirim Email
            </Button>
          </form>
        )}
      </AuthCard>
    </AuthLayouts>
  );
};

export default RegisterPage;
