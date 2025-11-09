"use client";
import Image from "next/image";
import { useFormik } from "formik";
import axios from "axios";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks";
import { MainHeader } from "@/app/_components/organisms";
import { useRouter } from "next/navigation";

const initialValues = {
  fullname: "",
  birthdate: "",
  phone: "",
  address: "",
  image: "",
};

export default function Profil() {
  const authCtx = useAuth();
  const {push} = useRouter()
  const [imageName, setImageName] = useState<any>("");
  const formik = useFormik({
    initialValues,
    onSubmit: (values) => {
      const sendData = {
        fullname: values.fullname,
        birthdate: values.birthdate ? new Date(values.birthdate).toISOString() : null,
        phone: values.phone,
        address: values.address,
        image: imageName,
      };
      axios
        .put(`/api/users/${authCtx.userId}`, sendData)
        .then(({ data }) => {
          toast.success("Ubah data Berhasil");
        })
        .catch((err) => {
          toast.error(err?.response?.data?.message);
        });
    },
  });

  useEffect(() => {
    // if (!authCtx?.token) {
    //   push('/')
    // }
    const getUserData = async () => {
      axios
        .get(`/api/users/${authCtx.userId}`)
        .then(({ data }) => {
          setImageName(data?.image || "");
          formik.setValues({
            fullname: data.fullname || "",
            address: data.address || "",
            birthdate: data.birthdate ? data.birthdate.split("T")[0] : "",
            phone: data.phone || "",
            image: data?.image,
          });
        })
        .catch((err) => {
          console.log(err);

          toast.error("Error mengambil data user");
        });
    };
    formik.values.fullname === "" ? getUserData() : null;
  }, [authCtx, imageName, formik]);

  return (
    <div
      id="profil"
      className="w-full min-h-screen bg-[#78B1A0] bg-cover bg-fixed lg:bg-center bg-left flex justify-center items-center px-[10%] flex-wrap py-[100px]"
    >
      <MainHeader />
      <div className="kiri flex flex-col lg:basis-[30%] basis-[50%] justify-center items-center">
        <div className="w-[200px] h-[200px] rounded-sm border-none relative flex justify-center items-center">
          <img
            src={imageName || "/characters/Rega.png"}
            alt=""
            width={200}
            height={200}
            className="bg-cover border-none bg-no-repeat rounded-sm"
          />
        </div>
        <div className="flex w-full justify-center items-center">
          <input
            className="w-[120px] mt-5 file:mr-8 file:py-2 file:px-4
               file:rounded-full file:border-0
               file:text-sm file:font-semibold
            file:bg-violet-50 file:text-violet-700
            hover:file:bg-violet-100"
            id="boxFile"
            type="file"
            name={"fotoProduk"}
            //   value={}
            onChange={async (e) => {
              const { files } = e.target;
              const formData = new FormData()
              formData.append('file', files ? files[0] : "")
              await axios.post(`${process.env.NEXT_PUBLIC_BUCKET_URL}/upload`, formData, {
                headers: {
                  'Content-Type': "multipart/form-data"
                }
              }).
              then(({data}) => {
                toast.success("tekan FINISH untuk simpan")
                setImageName(data?.filePath);
              }).catch(() => {
                toast.error("Gagal Upload Gambar")
              })
            }}
          />
        </div>
      </div>
      <div className="kanan flex basis-[60%] border-slate-950 justify-center items-center mt-[50px]">
        <form
          onSubmit={formik.handleSubmit}
          className="lg:w-[500px] md:w-[500px] w-[300px] sm:w-[400px] bg-[#E1ECEB] md:px-8 rounded-3xl py-[50px]"
        >
          <input
            type="hidden"
            value={`${process.env.NEXT_PUBLIC_BUCKET_URL}/${imageName}`}
          />
          <div className=" w-[300px] lg:w-[500px] md:w-[400px] px-6 pb-[10px]">
            <input
              type="text"
              placeholder="Name"
              name="fullname"
              onChange={formik.handleChange}
              value={formik.values.fullname}
              className="lg:w-[300px] w-full py-1 px-2 text-sm outline-none border-2 rounded-md border-black"
            />
          </div>
          <div className=" w-[300px] lg:w-[500px] md:w-[400px] px-6 pb-[10px]">
            <input
              type="text"
              placeholder="Phone"
              name="phone"
              onChange={formik.handleChange}
              value={formik.values.phone}
              className="lg:w-[300px] w-full py-1 px-2 text-sm outline-none border-2 rounded-md border-black"
            />
          </div>
          <div className=" w-[300px] lg:w-[500px] md:w-[400px] px-6 pb-[10px]">
            <input
              type="date"
              placeholder="Birthdate"
              name="birthdate"
              onChange={formik.handleChange}
              value={formik.values.birthdate}
              className="lg:w-[300px] w-full py-1 px-2 text-sm outline-none border-2 rounded-md border-black"
            />
          </div>
          <div className="w-[300px] lg:w-[500px] md:w-[400px] px-6">
            <textarea
              placeholder="Adress"
              name="address"
              onChange={formik.handleChange}
              value={formik.values.address}
              className="lg:w-[300px] w-full py-1 px-2 text-sm outline-none pb-[100px] border-2 rounded-md border-black"
            ></textarea>
          </div>
          <div className="mt-3 flex justify-end p-5">
            <button
              type="submit"
              className="bg-primary-cyan py-2 px-5 rounded-lg font-semibold text-sm border-[1px] border-black"
            >
              Finish
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
