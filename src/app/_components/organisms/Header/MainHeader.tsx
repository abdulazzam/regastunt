"use client";

import React from "react";
import { Flexbox } from "@/app/_components/layouts";
import Link from "next/link";
import { headerNav } from "@/constants";
import Image from "next/image";
import { useAuth } from "@/hooks";
import { useState } from "react";
import { Popconfirm } from "antd";
import { redirect } from "next/navigation";
import { useRouter } from "next/navigation";
type TProps = {};

export const MainHeader: React.FC<TProps> = () => {
  const authContext = useAuth();
  const [dropDown, setDropDown] = useState(false);
  const router = useRouter()

  return (
    <header className="fixed top-0 right-0 left-0 w-full bg-primary-cyan z-30 sm:px-[4%] px-[5%] flex justify-between items-center">
      <Flexbox className="flex items-center justify-between w-full [&>*]:flex-1 gap-3 ">
        <Link href="/" className="flex-1 md:pr-40">
          <Flexbox className="items-center h-[90px]">
            <Image
              src={"/images/logo-regastunt.png"}
              alt=""
              width={360}
              height={150}
              className="w-[225px]"
            />
          </Flexbox>
        </Link>
        <nav
          className={
            dropDown
              ? "md:relative   absolute md:w-[0] md:h-full w-[200px] h-screen top-0 md:right-0 md:bg-transparent md:text-black right-[0px] bg-primary-cyan text-black -z-10 flex flex-col p-5 duration-500"
              : " md:relative absolute md:w-[0] md:h-full w-[200px] h-screen top-0 md:right-0 md:bg-transparent md:text-black bg-white text-primary-cyan z-10 flex flex-col p-5 right-[-200px] duration-500"
          }
        >
          <ul className="flex hover:[&>li]:underline hover:[&>li]:scale-105 items-center justify-end md:flex-row flex-col gap-8 md:gap-4 font-semibold pt-[80px] md:pt-0">
            {headerNav?.map((nav) => (
              <li key={nav?.id}>
                <Link href={nav?.link} className="px-[20px]">
                  {nav?.name}
                </Link>
              </li>
            ))}
            {authContext.token && (
              <>
                <li>
                  <Link href={"/materi"} className="px-[20px]">
                    Materi
                  </Link>
                </li>
                <li className="font-bold">
                  <Link href={"/profile"}>Profile</Link>
                </li>
                <Popconfirm
                  title="Konfirmasi Logout"
                  description="Yakin ingin logout?"
                  okType="text"
                  okButtonProps={{ danger: true }}
                  onConfirm={() => {
                    authContext.authLogout();
                    router.push("/");
                  }}
                >
                  <li className="text-red-500 cursor-pointer font-bold">
                    Logout
                  </li>
                </Popconfirm>
              </>
            )}
            <Image
              src="/images/Logo-DPRM-UI.png"
              alt=""
              className="md:hidden"
              width={159}
              height={49}
            />
            <Image
              src="/images/Logo-FIK-UI.png"
              alt=""
              className="md:hidden"
              width={152}
              height={51}
            />
          </ul>
        </nav>
        <nav className="md:flex gap-4 justify-end hidden">
          <Image
            src="/images/Logo-DPRM-UI.png"
            alt=""
            width={159}
            height={49}
          />
          <Image src="/images/Logo-FIK-UI.png" alt="" width={152} height={51} />
        </nav>
        <span
          className="md:hidden block absolute top-[50%] right-[10px] transform translate-x-[-10px] translate-y-[-50%]"
          onClick={() => setDropDown((prev) => !prev)}
        >
          <img
            src={dropDown ? "/icons/close.png" : "/icons/menu.png"}
            alt=""
            className="md:hidden block w-[25px]"
          />
        </span>
      </Flexbox>
    </header>
  );
};
