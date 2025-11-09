import { Heading } from "@/app/_components/atoms";
import { Poppins } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const poppins = Poppins({ subsets: ["latin"], weight: "400" });

export default function Footer() {
  return (
    <footer
      id="footer"
      className={`${poppins.className} w-full px-[5%] py-[50px] relative bg-primary-cyan -mt-[20px] sm:-mt-[20px] md:-mt-[20px] overflow-hidden`}
    >
      <div
        className="flex justify-between items-center flex-wrap"
        data-aos="fade-down"
        data-aos-duration="3000"
      >
        <div className="sm:basis-[25%] md:basis-[30%] basis-[40%] flex flex-col">
          <Heading level={6} className="mb-5">
            Connect
          </Heading>
          <a href="mailto:regastunt@gmail.com" target="_blank" className="flex text-sm cursor-pointer">
            <Image
              src={"/icons/email.png"}
              alt="youtube"
              width={20}
              height={20}
              className="mr-2"
            />
            regastunt@gmail.com
          </a>
          <a href="https://wa.me/08221130943" target="_blank" className="flex mt-3 text-sm cursor-pointer">
            <Image
              src={"/icons/apple.png"}
              alt="youtube"
              width={20}
              height={20}
              className="mr-2"
            />
            08221130943
          </a>
          <a href="https://www.tiktok.com/@cregastunt" className="flex mt-3 text-sm">
            <Image
              src={"/icons/tiktok.png"}
              alt="youtube"
              width={20}
              height={20}
              className="mr-2"
            />
            @cregastunt
          </a>
          <a
            href="https://www.instagram.com/regastunt_id/"
            className="flex mt-3 text-sm"
          >
            <Image
              src={"/icons/instagram.png"}
              alt="youtube"
              width={20}
              height={20}
              className="mr-2"
            />
            regastunt_id
          </a>
        </div>
        <div className="sm:basis-[25%] md:basis-[30%] basis-[40%] flex flex-col">
          <Heading level={6} className="mb-5">
            Quick Link
          </Heading>
          <Link href={"/"} className="text-sm">
            Beranda
          </Link>
          <Link href={"/#about"} className="pt-3 text-sm">
            About
          </Link>
          <Link href={"/#contact"} className="pt-3 text-sm">
            Contact
          </Link>
          <Link href={"/"} className="pt-3 text-sm text-transparent">
            .
          </Link>
        </div>
        <div className="sm:basis-[50%] md:basis-[40%] basis-[90%] flex flex-col mt-5 sm:mt-0">
          <Heading level={6} className="mb-5">
            Informasi
          </Heading>
          <p className="text-sm text-justify">
            Remaja Cegah Stunting (ReGaStunt) adalah sebuah website yang
            dikembangkan oleh Fakultas Ilmu Keperawatan Universitas Indonesia
            dalam upaya mendukung para remaja dalam memahami pentingnya bagi
            para remaja untuk mencegah kejadian stunting sejak dini demi masa
            depan mereka dan generasi selanjutnya.
          </p>
          <a href="https://www.youtube.com/@RemajaCegahStunting?sub_confirmation=1" className="flex justify-center items-center w-[130px] bg-[red] text-white text-sm py-2 px-5 border-none rounded-md mt-5">
            <Image
              src={"/icons/youtube.png"}
              alt="youtube"
              width={20}
              height={20}
              className="mr-2"
            />{" "}
            Subscribe
          </a>
        </div>
      </div>
      <p className="text-xs text-center absolute bottom-0 left-0 right-0 flex justify-center items-end p-5">
        © Departemen Anak FIK UI
      </p>
    </footer>
  );
}
