"use client";

import { IoPersonOutline } from "react-icons/io5";
import { useFormik } from "formik";
import Link from "next/link";
import { CiLock, CiMail } from "react-icons/ci";

import { Button, Heading, Text, TextInput } from "@/app/_components/atoms";
import { AuthCard } from "@/app/_components/molecules";
import axios from "axios";
import { toast } from "react-toastify";
import { useRouter } from 'next/navigation';
type TProps = {};

const RegisterForm: React.FC<TProps> = () => {
  const { push } = useRouter();

  const formik = useFormik({
    initialValues: {
      fullname: "",
      username: "",
      email: "",
      password: "",
    },
    onSubmit: (values) => {
      axios
        .post(`/api/auth/register`, values)
        .then(() => {
          toast.success("Daftar Berhasil");
          push("/auth/login");
        })
        .catch((err) => {
          toast.error(err?.response?.data?.message);
        });
    },
  });

  return (
    <AuthCard>
      <Heading level={4} className="font-bold">
        Register
      </Heading>
      <form onSubmit={formik.handleSubmit} className="flex flex-col gap-6">
        <TextInput
          fullWidth
          placeholder="Fullname"
          name="fullname"
          icon={<IoPersonOutline size={24} />}
          iconPosition="right"
          onChange={formik.handleChange}
          value={formik.values.fullname}
        />
        <TextInput
          fullWidth
          placeholder="Username"
          name="username"
          icon={<IoPersonOutline size={24} />}
          iconPosition="right"
          onChange={formik.handleChange}
          value={formik.values.username}
        />
        <TextInput
          fullWidth
          placeholder="Email"
          name="email"
          type="email"
          icon={<CiMail size={24} />}
          iconPosition="right"
          onChange={formik.handleChange}
          value={formik.values.email}
        />
        <TextInput
          fullWidth
          placeholder="Password"
          name="password"
          type="password"
          icon={<CiLock size={24} />}
          iconPosition="right"
          onChange={formik.handleChange}
          value={formik.values.password}
        />
        <Button
          fullWidth
          type="submit"
          className="bg-gray-900 text-gray-100 flex justify-center"
        >
          Register
        </Button>
        <Text level={5} className="text-center">
          {"Already Have an Account?"}{" "}
          <Link href="/auth/login" className="text-gray-100">
            Login
          </Link>
        </Text>
      </form>
    </AuthCard>
  );
};

export const RegisterFormLoading: React.FC<TProps> = () => {
  return <div>Loading...</div>;
};

export default RegisterForm;
