"use client";

import { CiLock, CiMail } from "react-icons/ci";
import { useFormik } from "formik";

import {
  Button,
  Checkbox,
  Heading,
  Text,
  TextInput,
} from "@/app/_components/atoms";
import { AuthCard } from "@/app/_components/molecules";
import { Flexbox } from "@/app/_components/layouts";
import Link from "next/link";
import { toast } from "react-toastify";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks";
import { useEffect, useState } from "react";

type TProps = {};

const LoginForm: React.FC<TProps> = () => {
  const { push } = useRouter();
  const auth = useAuth();
  const [rememberMe, setRememberMe] = useState<boolean>(false);
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    onSubmit: (values) => {
      axios
        .post(`/api/auth/login`, values)
        .then(({ data }) => {
          if (rememberMe) {
            localStorage.setItem("rememberMe", JSON.stringify(values));
          } else {
            localStorage.removeItem("rememberMe");
          }
          toast.success("Login Berhasil");
          auth.authLogin(data?.token, data?.userId);
          push("/");
        })
        .catch((err) => {
          toast.error(err?.response?.data?.message);
        });
    },
  });

  useEffect(() => {
    const rememberLogin = localStorage.getItem("rememberMe");
    if (rememberLogin) {
      formik.setValues(JSON.parse(rememberLogin));
      setRememberMe(true)
    }
  }, []);

  return (
    <AuthCard>
      <Heading level={4} className="font-bold">
        Login
      </Heading>
      <form onSubmit={formik.handleSubmit} className="flex flex-col gap-6">
        <TextInput
          fullWidth
          placeholder="Email atau Username"
          name="email"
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
        <Flexbox className="justify-between items-center">
          <Checkbox
            label="Remember Me"
            defaultChecked={rememberMe}
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
          />
          <Link href="/forgot-password">
            <Text level={5} className="text-gray-100">
              Forgot Password?
            </Text>
          </Link>
        </Flexbox>
        <Button
          fullWidth
          type="submit"
          className="bg-gray-900 text-gray-100 flex justify-center"
        >
          Login
        </Button>
        <Text level={5} className="text-center">
          {"Don't Have an Account?"}{" "}
          <Link href="/auth/register" className="text-gray-100">
            Register
          </Link>
        </Text>
      </form>
    </AuthCard>
  );
};

export const LoginFormLoading: React.FC<TProps> = () => {
  return <div>Loading...</div>;
};

export default LoginForm;
