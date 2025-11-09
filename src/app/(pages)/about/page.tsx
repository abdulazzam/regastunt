"use client";
import Image from "next/image";
import React from "react";
import { useRouter } from "next/navigation";
export default function About() {
  const router = useRouter();
  return (
    <div
      className="w-full h-full bg-[#00704E82] bg-bottom sm:px-[8%] sm:py-[10%] px-[5%] py-[10%]"
      id="about"
    >
      <div className="w-full h-full flex sm:flex-row items-center flex-col justify-center">
        <div className="sm:flex-1" data-aos="fade-right">
          <h1 className="sm:text-[48px] text-[30px] font-semibold mb-5">
            About Us
          </h1>
          <p className="sm:text-[18px] text-[15px] font-semibold text-justify">
            Masalah stunting adalah salah satu permasalahan gizi yang menjadi
            fokus Pemerintah Indonesia. Masalah anak dengan tinggi badan rendah
            (stunting) merupakan salah satu permasalahan gizi yang dihadapi di
            dunia, khususnya di negara-negara miskin dan berkembang.
          </p>
          <div className="mt-7">
            <button
              className="px-5 py-2 bg-primary-cyan text-black font-bold border-[1px] border-black rounded-md mr-5"
              onClick={() => router.push("/detailAbout")}
            >
              Read More
            </button>
          </div>
        </div>

        <div className="flex sm:flex-1 justify-end pt-10">
          <Image
            src={"/images/aboutlin.png"}
            alt="aboutlin"
            width={350}
            height={350}
            className="md:h-[500px] md:w-[500px]"
          />
        </div>
      </div>
    </div>
  );
}
