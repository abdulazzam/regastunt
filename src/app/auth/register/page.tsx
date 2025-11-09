'use client'

import { AuthLayouts } from '@/app/_components/layouts';
import { RegisterFormLoading } from '@/app/_modules/AuthModules/RegisterForm';
import { useAuth } from '@/hooks';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { Suspense, useEffect } from 'react';

const RegisterForm = dynamic(() => import('@/app/_modules/AuthModules/RegisterForm'), {ssr: false})

const RegisterPage = () => {
  const authCtx = useAuth()
  const {push} = useRouter()

  useEffect(() => {
    if (authCtx?.token) {
      push('/')
    }
  }, [authCtx, push])

  return (
    <AuthLayouts>
      <Suspense fallback={<RegisterFormLoading />}>
        <RegisterForm />
      </Suspense>
    </AuthLayouts>
  );
};

export default RegisterPage;
