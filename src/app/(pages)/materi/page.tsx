"use client";

import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import ReactPlayer from "react-player";
import { useFormik } from "formik";
import { useAuth } from "@/hooks";
import ModalQuiz from "@/app/_components/organisms/Modal/ModalQuiz";
import { MainHeader } from "@/app/_components/organisms";
import { FaCheck } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import { useRouter } from "next/navigation";
import { Drawer, FloatButton } from "antd";
import { Dialog } from "@headlessui/react";

export default function Materi() {
  const autchCtx = useAuth();
  const { push } = useRouter();
  const [materi, setMateri] = useState<any>([]);
  const [inQuiz, SetInQuiz] = useState<boolean>(false);
  const [isDrawerOpen, setDrawerOpen] = useState<boolean>(true);
  const [isQuizTouched, setQuizTouched] = useState<boolean>(false);
  const [isDrawerFinishAllOpen, setDrawerFinishAllOpen] =
    useState<boolean>(false);
  const [videoFinished, SetVideoFinished] = useState<boolean>(false);
  const [maxMateri, SetMaxMateri] = useState<number>(5);
  const [commentar, setCommentar] = useState<any>([]);
  const [isClient, setIsClient] = useState(false);

  const [selectedMateri, setSelectedMateri] = useState<any>({});
  const formik = useFormik({
    initialValues: {
      commentar: "",
    },
    onSubmit: (values) => {
      selectedMateri?.id_course
        ? axios
            .post(`/api/commentar/${selectedMateri?.id_course}`, {
              ...values,
              id_course: materi?.id_course,
              id_user: autchCtx?.userId,
            })
            .then(({ data }) => {
              setCommentar((prev: any) => [...prev, data]);
              toast.success("Berhasil Komentar");
            })
            .catch((err) => {
              toast.error("Error Tambah Komentar");
            })
        : null;
    },
  });

  const getFullMateri = async () => {
    axios
      .get(`/api/materi?idUser=${autchCtx.userId}`)
      .then(({ data }) => {
        setMateri(data);
        if (data.length > 0) {
          setSelectedMateri((prev: any) => {
            return prev?.index ? { ...data[prev.index], index: prev.index } : { ...data[0], index: 0 }
          });
        }
      })
      .catch((err) => {
        console.log(err);

        toast.error("Error ambil materi");
      });
  };

  useEffect(() => {
    getFullMateri();
    setIsClient(true);
    // if (!autchCtx?.token) {
    //   push("/");
    // }
  }, [autchCtx]);

  useEffect(() => {
    const getCommentars = async () => {
      axios
        .get(`/api/commentar/${selectedMateri?.id_course}`)
        .then(({ data }) => {
          setCommentar(data);
        })
        .catch((err) => {
          console.log(err);
          toast.error("Error ambil commentar");
        });
    };
    selectedMateri.id_course ? getCommentars() : null;
    
    setQuizTouched(false)
  }, [selectedMateri]);

  const displayedMateri = materi;
  // const displayedMateri = materi.slice(0, maxMateri);


  useEffect(() => {
    console.log(isQuizTouched);
    
    selectedMateri?.index >= materi?.length - 1 &&
      videoFinished &&
      isQuizTouched &&
      setDrawerFinishAllOpen(true);
  }, [videoFinished, selectedMateri, materi, isQuizTouched]);

  const nextMateri = () => {
    SetVideoFinished(false);
    if (selectedMateri?.index < materi?.length - 1) {
      setSelectedMateri({
        ...materi[selectedMateri?.index + 1],
        index: selectedMateri?.index + 1,
      });
    }
  }

  return (
    <>
      <MainHeader />
      <FloatButton
        className="left-4 top-24 z-[60]"
        icon={<GiHamburgerMenu />}
        onClick={() => setDrawerOpen(true)}
      />
      <div
        id="materi"
        className={`wrap bg-fixed bg-center bg-cover w-full h-screen flex ${
          isDrawerOpen ? "justify-end" : "justify-center"
        } items-center px-[5%] flex-wrap border-b-slate-950`}
      >
        {/* <div className="kiri flex lg:basis-[30%] md:h-[75vh] basis-[100%] justify-between"> */}
        {/* <div className="overflow-auto sidebar flex items-center justify-center flex-wrap md:flex-nowrap md:flex-col h-full lg:w-[300px] w-full bg-primary-cyan  lg:p-10  p-5 rounded-lg mt-[100px] md:mt-0"> */}
        <Drawer
          title="Materi"
          className="bg-primary-cyan"
          placement="left"
          onClose={() => setDrawerOpen(false)}
          open={isDrawerOpen}
          mask={false}
        >
          {displayedMateri?.map((x: any, index: number) => (
            <div
              key={x?.id_course}
              onClick={() => {
                setSelectedMateri({ ...x, index });
                setDrawerOpen(false);
              }}
              className={`card hover:underline flex justify-center items-center mx-[0.4rem] w-full flex-1 mb-5 font-semibold py-2 px-2 rounded-md shadow-lg cursor-pointer transition-all hover:bg-primary-blue ${
                x.id_course === selectedMateri.id_course
                  ? "bg-primary-blue"
                  : "bg-slate-100"
              }`}
            >
              <h2 className="text-xs text-center">{x.course_title}</h2>
              {x?.status_course?.length > 0 && (
                <FaCheck className="ml-2 text-green-500" />
              )}
            </div>
          ))}
        </Drawer>
        {/* <div
              onClick={() => SetMaxMateri((prev) => prev + 5)}
              className="max-h-12 flex justify-center items-center mr-3 w-[80px] md:w-full mb-5 bg-slate-400 font-semibold py-2 px-2 rounded-md shadow-lg cursor-pointer hover:bg-primary-blue transition-all"
            >
              <Link href="#" className=" font-semibold text-xs text-center">
                More
              </Link>
            </div> */}
        {/* </div> */}
        {/* </div> */}
        <div className="kanan md:mt-20 no-scrollbar flex lg:basis-[70%] basis-[100%] flex-col mt-[50px] overflow-auto max-h-[80vh]">
          <div className="w-full mb-3">
            <h1 className="text-center text-3xl font-bold">
              {selectedMateri?.course_title}
            </h1>
          </div>
          <form
            onSubmit={formik.handleSubmit}
            className="flex basis-[70%] flex-col"
          >
            <div className="w-full h-[300px] md:h-[470px] bg-slate-300 flex justify-center items-center">
              {isClient ? (
                <ReactPlayer
                  onEnded={() => {
                    SetVideoFinished(true);
                    axios.post("/api/materi/progress", {
                      idUser: autchCtx?.userId,
                      idCourse: selectedMateri?.id_course,
                    });
                  }}
                  url={selectedMateri?.video}
                  height={"100%"}
                  width={"100%"}
                />
              ) : (
                "Loading..."
              )}
            </div>
            <section className="my-4">
              <p className="indent-2">{selectedMateri?.course_desc}</p>
            </section>
            <div className="mt-4 mb-2 w-full">
              <textarea
                placeholder="Berikan komentar"
                name="commentar"
                id="commentar"
                onChange={formik.handleChange}
                value={formik.values.commentar}
                className="pb-8 w-full py-2 px-3 bg-slate-300 outline-none rounded-md placeholder:text-black placeholder:text-sm"
              ></textarea>
            </div>
            <div className="">
              <button className="py-2 px-4 bg-primary-cyan rounded-md text-sm font-semibold">
                kirim
              </button>
            </div>
          </form>
          <ul className="my-4 max-h-screen flex flex-col gap-2">
            {commentar?.map((comment: any) => (
              <li
                key={comment.id_comment}
                className="bg-gray-100 p-4 rounded-md flex flex-col justify-center"
              >
                <p className="flex-1 whitespace-pre-wrap">
                  {comment.commentar}
                </p>
                <p className="text-slate-600 text-right">
                  {comment.users.fullname}
                </p>
              </li>
            ))}
          </ul>

          {selectedMateri?.quiz?.length > 0 &&
            (selectedMateri?.status_course?.filter(
              (item: any) => item.id_course === selectedMateri?.id_course
            ).length > 0 ||
              videoFinished) && (
              <button
                onClick={() => SetInQuiz(true)}
                className="py-2 px-8 bg-primary-cyan rounded-md text-lg font-semibold mx-auto w-fit"
              >
                Quiz
              </button>
            )}

          {selectedMateri?.quiz?.length > 0 ? (
            <ModalQuiz
              quiz={selectedMateri?.quiz}
              isOpen={inQuiz}
              onClose={() => {
                SetInQuiz(false)
                setQuizTouched(true)
              }}
              refetch={getFullMateri}
              nextMateri={nextMateri}
              nextMateriDisabled={selectedMateri?.index <= 0}
            />
          ) : null}

          <div className="flex basis-[30%] justify-between py-[20px]">
            <button
              disabled={selectedMateri?.index <= 0}
              className="disabled:opacity-30 py-2 px-5 bg-primary-cyan rounded-md text-sm font-semibold"
              onClick={() => {
                SetVideoFinished(false);
                if (selectedMateri?.index > 0) {
                  setSelectedMateri({
                    ...materi[selectedMateri?.index - 1],
                    index: selectedMateri?.index - 1,
                  });
                }
              }}
            >
              Sebelumnya
            </button>
            <button
              disabled={selectedMateri?.index >= materi?.length - 1}
              className="disabled:opacity-30 py-2 px-5 bg-primary-cyan rounded-md text-sm font-semibold"
              onClick={() => {
                SetVideoFinished(false);
                if (selectedMateri?.index < materi?.length - 1) {
                  setSelectedMateri({
                    ...materi[selectedMateri?.index + 1],
                    index: selectedMateri?.index + 1,
                  });
                }
              }}
            >
              Selanjutnya
            </button>

            <Dialog
              onClose={() => setDrawerFinishAllOpen(false)}
              open={isDrawerFinishAllOpen}
              className="fixed inset-0 flex justify-center items-center bg-gray-900 bg-opacity-60 z-[70]"
            >
              <Dialog.Panel className="h-fit w-[320px] px-6 py-4 bg-gray-100 flex flex-col justify-center items-center gap-8 rounded-lg">
                <Dialog.Title className="text-4xl text-center">
                  Selamat Anda telah menyelesaikan semua video materi!
                </Dialog.Title>
                <Dialog.Description>
                  <button
                    className="disabled:opacity-30 py-2 px-5 bg-primary-cyan rounded-md text-sm font-semibold"
                    onClick={() => setDrawerFinishAllOpen(false)}
                  >
                    Tutup
                  </button>
                </Dialog.Description>
              </Dialog.Panel>
            </Dialog>
          </div>
        </div>
      </div>
    </>
  );
}
