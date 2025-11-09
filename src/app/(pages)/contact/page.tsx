"use client";

import { Heading } from "@/app/_components/atoms";
import axios from "axios";
import Image from "next/image";
import React, { ChangeEvent, FormEventHandler, useState } from "react";
import { toast } from "react-toastify";

export default function Contact() {
  const [feedbackForm, setFeedbackForm] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const changeHandler = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { value, name } = e?.target;
    setFeedbackForm((prev) => ({ ...prev, [name]: value }));
  };

  const submitHandler: FormEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    axios
      .post("/api/feedback", feedbackForm)
      .then(() => {
        toast.success("Berhasil Menambahkan feedback");
        setFeedbackForm({ name: "", phone: "", message: "" });
      })
      .catch((err) => {
        toast.error("Kesalahan menambahakan feedback");
      });
  };

  return (
    <div
      id="contact"
      className="w-full h-full bg-main-bg-3 bg-center bg-cover flex flex-col items-center sm:py-[100px] py-[80px] sm:px-[10%] px-[5%]"
    >
      <div className="atas" data-aos="fade-down">
        <h1 className="sm:text-[48px] text-[30px] font-semibold mb-5 mx-auto text-center">
          Contact Us
        </h1>
        <Heading
          level={4}
          className="max-w-[500px] text-center mt-5 text-primary-blue"
        >
          All about stunting prevention among
        </Heading>
      </div>
      <div className="w-full bawah flex sm:flex-row justify-around items-start mt-20 flex-col gap-4">
        <div className="bawah-kiri flex-1 flex flex-col gap-4 justify-center items-center mx-auto py-4">
          <a
            className="border-[1px] border-black py-2 px-5 text-base rounded-sm bg-white w-[230px] flex justify-center items-center whitespace-nowrap"
            data-aos="fade-down"
            href="https://wa.me/6282211309407"
          >
            <Image
              src={"/icons/whatsapp.png"}
              alt="whatsapp"
              width={32}
              height={32}
              className="mr-3"
            />{" "}
            Whatsapp Us
          </a>
          <a
            className="border-[1px] border-black py-2 px-5 text-base rounded-sm bg-white w-[230px] flex justify-center items-center whitespace-nowrap"
            data-aos="fade-up"
            href="mailto:regastunt@gmail.com"
          >
            <Image
              src={"/icons/gmail.png"}
              alt="whatsapp"
              width={32}
              height={32}
              className="mr-3"
            />
            Gmail Us
          </a>
        </div>
        <div className="bawah-kanan flex-1" data-aos="zoom-in-up">
          <form
            onSubmit={submitHandler}
            className="max-w-[500px] bg-slate-100 py-5 px-10 rounded-lg"
          >
            <Heading level={6} className="mb-7">
              Hubungi <span className="text-primary-blue">RegaStunt</span>
            </Heading>
            <div className="name mb-5">
              <input
                name="name"
                onChange={changeHandler}
                value={feedbackForm.name}
                type="text"
                className="border w-full outline-none text-sm rounded-sm border-slate-900 py-1 px-5 focus:border-sky-500"
                placeholder="NAME"
              />
            </div>
            <div className="no-telp mb-5">
              <input
                name="phone"
                onChange={changeHandler}
                value={feedbackForm.phone}
                type="text"
                className="border w-full outline-none text-sm rounded-sm border-slate-900 py-1 px-5 focus:border-sky-500"
                placeholder="PHONE"
              />
            </div>
            <div className="message">
              <textarea
                name="message"
                onChange={changeHandler}
                value={feedbackForm.message}
                className="border w-full outline-none text-sm rounded-sm border-slate-900 focus:border-sky-500 pb-[100px] px-5 py-1"
                placeholder="WRITE YOUR MESSAGE"
              />
            </div>
            <button className="w-[100px] flex justify-center items-center py-2 px-5 border-[1px] border-black bg-primary-blue text-sm font-semibold mt-5 rounded-md">
              Kirim{" "}
              <Image
                src={"/icons/send.png"}
                alt="send"
                width={20}
                height={20}
                className="ml-3"
              />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
