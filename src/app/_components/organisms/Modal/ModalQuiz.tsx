import { useAuth } from "@/hooks";
import { Dialog } from "@headlessui/react";
import axios from "axios";
import { Formik } from "formik";
import React, { FormEventHandler, useEffect, useState } from "react";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  quiz: any[];
  refetch?: () => void;
  nextMateri?: () => void;
  nextMateriDisabled?: boolean;
};

export default function ModalQuiz({
  isOpen,
  onClose,
  quiz,
  refetch,
  nextMateri,
  nextMateriDisabled,
}: Props) {
  const authCtx = useAuth();
  const [score, setScore] = useState<number>(-1);
  const [isModalScoreOpen, setModalScoreOpen] = useState<boolean>(false);
  const [initialValues, setInitialValues] = useState<any>({});

  useEffect(() => {
    setInitialValues({});
    let scoreCounter = 0;
    let isTouched = false;
    quiz?.map((question) => {
      question?.user_quiz_answer?.map((answer: any) => {
        const { id_quiz, id_quiz_answer, quiz_answer } = answer;
        setInitialValues((prev: any) => ({
          ...prev,
          [id_quiz]: quiz_answer?.status,
        }));
        if (answer?.quiz_answer?.status === "Correct") {
          isTouched = true;
          scoreCounter += 1;
        }
      });
    });
    setScore(isTouched ? scoreCounter : -1);
  }, [quiz]);

  const handleSubmit: FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    setScore(
      () => Object.values(initialValues).filter((e) => e === "Correct").length
    );
    setModalScoreOpen(true);
  };

  return (
    <>
      <Dialog
        onClose={() => {
          setModalScoreOpen(false);
        }}
        open={isModalScoreOpen}
        className="fixed inset-0 flex justify-center items-center bg-gray-900 bg-opacity-60 z-[71]"
      >
        <Dialog.Panel className="p-12 bg-[#50A5B5] flex flex-col items-center justify-center gap-8 font-bold border border-black rounded-md">
          <Dialog.Title className="font-bold text-3xl">
            Nilai Anda = {score > -1 ? score : null} / {quiz.length}
          </Dialog.Title>
          <Dialog.Description className="flex flex-col gap-8">
            <h4>Selamat anda telah menyelesaikan materi ini</h4>
            <div className="flex justify-end gap-4">
              <button
                className="bg-primary-tosca px-4 py-2 text-gray-900 rounded-md text-semibold border-[1px] w-fit border-black translate-y-6 translate-x-4"
                onClick={() => {
                  refetch ? refetch() : null
                  setModalScoreOpen(false);
                }}
              >
                Kembali
              </button>
              <button
                className="bg-primary-tosca px-4 py-2 text-gray-900 rounded-md text-semibold border-[1px] w-fit border-black translate-y-6 translate-x-4"
                type="submit"
                onClick={() => {
                  nextMateri ? nextMateri() : null; 
                  setModalScoreOpen(false);
                }}
              >
                Next Materi
              </button>
            </div>
          </Dialog.Description>
        </Dialog.Panel>
      </Dialog>

      <Dialog
        open={isOpen}
        onClose={onClose}
        className="fixed inset-0 flex justify-center items-center bg-gray-900 bg-opacity-60 z-[70]"
      >
        <Dialog.Panel className="w-full h-full bg-gray-100 flex flex-col gap-8">
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col justify-center items-center bg-primary-tosca gap-2 p-4">
              <Dialog.Title className="text-2xl font-semibold text-center">
                Quiz
              </Dialog.Title>
              <Dialog.Description>
                {/* Final Score is: {score > -1 ? score : null} */}
              </Dialog.Description>
            </div>

            <ul className="flex flex-col gap-4 px-4">
              {quiz?.map((question: any, index) => (
                <li key={question.id_quiz}>
                  <h3>
                    {index + 1}. {question.question}
                  </h3>
                  <ul className="indent-4 mb-20">
                    {question.quiz_answer?.map((answer: any) => (
                      <li key={answer.id_quiz_answer}>
                        <input
                          id={answer.id_quiz_answer}
                          type="radio"
                          disabled={score >= 0}
                          value={answer.id_quiz_answer}
                          onChange={(e) => {
                            const { name, value } = e?.target;
                            axios.post("/api/quiz", {
                              idUser: authCtx?.userId,
                              question: name,
                              answer: value,
                            });
                            setInitialValues((prev: any) => ({
                              ...prev,
                              [name]: answer?.status,
                            }));
                          }}
                          defaultChecked={
                            score > -1 &&
                            question.user_quiz_answer.filter(
                              (item: any) =>
                                item?.id_quiz_answer === answer?.id_quiz_answer
                            )[0] &&
                            "checked"
                          }
                          name={answer.id_quiz}
                          className={`w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600`}
                        />
                        <label
                          htmlFor={answer.id_quiz_answer}
                          className={`ms-2 text-sm font-medium text-gray-900`}
                        >
                          {answer.text_answer}
                        </label>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>

            <div className="flex gap-4 justify-center absolute bottom-0 p-4 bg-[#50A5B5] left-0 right-0">
              <button
                type="button"
                className="bg-primary-tosca px-4 py-2 text-gray-900 rounded-md text-semibold border-[1px] border-black"
                onClick={onClose}
              >
                Kembali
              </button>
              <button
                type="button"
                className="bg-primary-tosca px-4 py-2 text-gray-900 rounded-md text-semibold border-[1px] border-black"
                onClick={() => setScore(-1)}
              >
                Ulang
              </button>
              <button
                className="bg-primary-tosca px-4 py-2 text-gray-900 rounded-md text-semibold border-[1px] border-black"
                type="submit"
              >
                Kirim
              </button>
            </div>
          </form>
        </Dialog.Panel>
      </Dialog>
    </>
  );
}
