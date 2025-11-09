"use client";
import { MainHeader } from "@/app/_components/organisms";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";

const ItemsComponents = ({ name, desc, src }: any) => (
  <div className="w-full flex items-center justify-center">
    <div
    key={1}
    className="w-[90%] h-[350px] lg:w-[300px] md:w-[350px] bg-[#36D2AC] md:m-4 py-5 px-3 flex flex-col items-center justify-center"
  >
    <img
      src={src}
      alt={name}
      className="w-[200px] h-[200px] rounded-full mb-3"
    />
    <p className="font-semibold text-center text-lg">{name}</p>
    <p className="text-base text-center">{desc}</p>
  </div>
  </div>
);

export default function DetailAbout() {
  const items = [
    // <ItemsComponents
    //   key="character-1"
    //   name="Agus"
    //   src="/characters/Agus.png"
    //   desc="Pemakai Narkoba"
    // />,
    // <ItemsComponents
    //   key="character-2"
    //   name="Celine"
    //   src="/characters/Celine.png"
    //   desc="Remaja Sukses"
    //   />,
    // <ItemsComponents
    //   key="character-3"
    //   name="Dewi"
    //   src="/characters/Dewi.png"
    //   desc="Hamil Dibawah Umur"
    //   />,
    // <ItemsComponents key="character-4" name="Dio" src="/characters/Dio.png" 
    // desc="Remaja Sukses"
    // />,
    // <ItemsComponents
    //   key="character-5"
    //   name="Jessica"
    //   src="/characters/Jessica_Anemia.png"
    //   desc="Remaja Anemia"
    //   />,
    // <ItemsComponents
    //   key="character-6"
    //   name="Justin"
    //   src="/characters/Justin.png"
    //   desc="Remaja Menderita Diabetes"
    //   />,
    // <ItemsComponents
    //   key="character-7"
    //   name="Nana"
    //   src="/characters/Nana.png"
    //   desc="Remaja Sukses"
    //   />,
    // <ItemsComponents
    //   key="character-8"
    //   name="Nani"
    //   src="/characters/Nani.png"
    //   desc="Departemen Keperawatan Anak"
    //   />,
    <ItemsComponents
      key="character-9"
      name="Rega"
      src="/characters/Rega.png"
      desc="Narator"
      />,
    <ItemsComponents
      key="character-10"
      name="Regi"
      src="/characters/Regi.png"
      desc="Narator"
      />,
    // <ItemsComponents key="character-11" name="Roy" src="/characters/Roy.png" 
    // desc="Perokok"
    // />,
    // <ItemsComponents
    //   key="character-12"
    //   name="Tasya"
    //   src="/characters/Tasya.png"
    //   desc="Remaja Terjebak Narkoba"
    //   />,
    // <ItemsComponents
    //   key="character-13"
    //   name="Tata"
    //   src="/characters/Tata.png"
    //   desc="Anak Stunting, Anaknya Ibu Dewi"
    //   />,
    // <ItemsComponents
    //   key="character-14"
    //   name="Tata dan Dava"
    //   src="/characters/Tata_dan_Dava.png"
    //   desc="Ibu dan Anak"
    //   />,
  ];
  return (
    <>
      <MainHeader />
      <div
        id="detailAbout"
        className="w-full h-full bg-bottom relative bg-[#00704E82]"
      >
        <div className="w-full h-full flex bg-cover bg-no-repeat sm:flex-row sm:px-[8%] sm:py-[10%] px-[5%] py-[10%] items-center flex-col justify-center">
          <div className="sm:flex-1 pt-[50px] lg:pt-[0]">
            <h1 className="sm:text-[48px] text-[30px] font-semibold mb-5">
              About Us
            </h1>
            <p className="sm:text-[18px] text-[13px] font-semibold text-justify">
              Masalah stunting adalah salah satu permasalahan gizi yang menjadi
              fokus Pemerintah Indonesia. Masalah anak dengan tinggi badan
              rendah (stunting) merupakan salah satu permasalahan gizi yang
              dihadapi di dunia, khususnya di negara-negara miskin dan
              berkembang. Stunting menjadi permasalahan karena berhubungan
              dengan meningkatnya risiko terjadinya kesakitan dan kematian,
              perkembangan otak suboptimal sehingga perkembangan motorik
              terlambat dan terhambatnya pertumbuhan mental.
            </p>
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

        <div className="bawah w-full h-full flex-col justify-center sm:pt-[100px] pt-[50px] ">
          <div className="logo mb-10 text-center bg-[#36D2AC] py-8">
            <h1 className="sm:text-[40px] text-[30px] font-semibold">
              Introduce The Character
            </h1>
          </div>
          <div className="wrap-card  py-10 flex justify-center flex-wrap w-full rounded-3xl overflow-hidden">
            <div className="w-full lg:w-[900px] md:w-[700px] flex justify-center items-center">
              <AliceCarousel
                items={items}
                autoPlay
                autoPlayInterval={2000}
                // infinite
                responsive={{
                  0: { items: 1, },
                  640: { items: 2 },
                  768: { items: 3 },
                  1024: { items: 4 },
                }}
                disableButtonsControls
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
