"use client";
import "react-alice-carousel/lib/alice-carousel.css";
import React, { useState } from "react";
import About from "../about/page";
import Contact from "../contact/page";
import Footer from "../footer/page";
import Link from "next/link";
import { useAuth } from "@/hooks";

export default function Dashboard() {
  const authCtx = useAuth();
  const Slider = [
    {
      url: "/images/main-bg-1.png",
    },
    {
      url: "/images/sec2.png",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    const firstSlide = currentIndex === 0;
    const newIndex = firstSlide ? Slider.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };
  const nextSlide = () => {
    const lastSlide = currentIndex === Slider.length - 1;
    const newIndex = lastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };
  return (
    <>
      <div
        id="dashboard"
        className="max-w-[2800px] w-full h-screen relative group"
      >
        <div
          style={{ backgroundImage: `url(${Slider[currentIndex].url})` }}
          className="w-full h-full 
          bg-top center bg-cover duration-500 flex lg:px-[10%] px-[5%] items-center"
        >
          <div
            className="sm:max-w-[600px] md:max-w-[650px] w-full md:mt-[0px] mt-[-100px]"
            data-aos="fade-down"
          >
            <h1 className="sm:text-[50px] text-[35px] font-bold">
              {currentIndex === 0 ? (
                <span>
                  Selamat Datang Di <span className="text-yellow-500">Re</span>
                  maja Ce<span className="text-yellow-500">ga</span>h{" "}
                  <span className="text-yellow-500">Stunt</span>ing
                </span>
              ) : (
                "Jaga Selalu Kesehatan...!!"
              )}
            </h1>
            <p className="sm:text-[20px] text-[15px] text-black font-semibold text-justify w-[75%] sm:w-[90%]">
              {currentIndex === 0
                ? "Cegah Stunting Sejak Dini!!... Stunting Dapat Mengganggu Pertumbuhan Fisik, Perkembangan Otak dan Juga Dapat Menyebabkan Masalah Kesehatan Lainnya"
                : "Stunting merupakan masalah kurang gizi kronis yang disebabkan oleh asupan gizi yang kurang dalam waktu cukup lama akibat pemberian makanan yang tidak sesuai dengan kebutuhan gizi. Stunting dapat terjadi mulai janin masih dalam kandungan dan baru nampak saat anak berusia dua tahun."}
            </p>
            <div className={`mt-5 ${authCtx.token && "hidden"}`}>
              <Link href="/auth/login">
                <button className="px-2 py-2 w-[100px] bg-primary-cyan text-black rounded-md mr-5 font-semibold border-[1px] border-black">
                  Login
                </button>
              </Link>
              <Link href="/auth/register">
                <button className="px-2 py-2 w-[100px] bg-primary-cyan rounded-md text-black font-semibold border-[1px] border-black">
                  Register
                </button>
              </Link>
            </div>
          </div>
        </div>
        <div className="lg:hidden group-hover:block absolute lg:top-[50%] top-[90%] -translate-x-0 translate-y-[-50%] left-5 rounded-full text-2xl p-2 bg-black/20 text-white cursor-pointer">
          <img
            src="/icons/left-arrow.png"
            alt=""
            className="w-[20px]"
            onClick={prevSlide}
          />
        </div>
        <div className="lg:hidden group-hover:block absolute lg:top-[50%] top-[90%] -translate-x-0 translate-y-[-50%] right-5 rounded-full text-2xl p-2 bg-black/20 text-white cursor-pointer">
          <img
            src="/icons/right-arrow.png"
            className="w-[20px]"
            alt=""
            onClick={nextSlide}
          />
        </div>
      </div>
      <About />
      <Contact />
      <Footer />
    </>
  );
}
