'use client'


import { Suspense, useEffect } from "react";
import dynamic from "next/dynamic";

import { AuthLayouts } from "@/app/_components/layouts";
import { LoginFormLoading } from "@/app/_modules/AuthModules/LoginForm";
import { useAuth } from "@/hooks";
import { useRouter } from "next/navigation";

const LoginForm = dynamic(() => import('@/app/_modules/AuthModules/LoginForm'), {ssr: false})

const LoginPage = () => {
  const authCtx = useAuth()
  const {push} = useRouter()

  useEffect(() => {
    if (authCtx?.token) {
      push('/')
    }
  }, [authCtx, push])

  return (
    <AuthLayouts>
      <Suspense fallback={<LoginFormLoading />}>
        <LoginForm />
      </Suspense>
    </AuthLayouts>
  );
};

export default LoginPage;
