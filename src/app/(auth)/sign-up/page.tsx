"use client";

import Button from "@/components/button";
import GridBackground from "@/components/GridBackground";
import Input from "@/components/Input";
import Image from "next/image";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function SignUp() {
  const [formInputs, setFormInputs] = useState({
    fullName: "",
    email: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormInputs((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await fetch(`${apiUrl}/waitlist`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formInputs),
      });
      if (!response.ok) {
        throw new Error(`Request Failed: ${response.status}`);
      }
      const data = await response.json();
      setMessage({
        type: "success",
        text: data.message,
      });
      setFormInputs({
        fullName: "",
        email: "",
      });
    } catch (err) {
      if (err instanceof Error) {
        console.error("Error", err.message);
        setMessage({
          type: "error",
          text: "An error occurred while submitting the form. Please try again.",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      setMessage(null);
    }, 5000);

    return () => clearTimeout(timer);
  }, [message]);
  const router = useRouter();
  return (
    <>
      <GridBackground className="absolute inset-0 -z-10 h-screen w-full" />
      <main className="font-secondary relative">
        <button
          className="go-back fixed left-4 top-4 z-20 flex h-11 items-center gap-2 rounded-full border border-(--border-subtle) bg-(--surface)/90 px-3 text-primary shadow-[0_12px_30px_rgba(28,27,27,0.08)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[0_18px_40px_rgba(239,90,34,0.14)] md:left-8 md:top-8 md:px-4"
          type="button"
          onClick={() => router.back()}
          aria-label="Go back"
        >
          <FaArrowLeftLong aria-hidden="true" />
          <span className="hidden text-sm font-bold leading-none sm:inline">
            Back
          </span>
        </button>
        <div className="container mx-auto px-6">
          <div className="content flex flex-col space-y-4 items-center justify-center h-screen">
            <h1 className="font-extrabold text-[20px] md:text-[48px] text-primary text-center md:max-w-160">
              Your people are waiting. Secure your spot.
            </h1>
            <p className="desc font-medium tetx-[16px] ">
              Don’t just show up. Get on the list.
            </p>
            {message && (
              <div
                role="status"
                className={`mt-4 flex items-center gap-3 rounded-xl border px-4 py-3 text-sm shadow-sm ${
                  message.type === "success"
                    ? "border-green-200 bg-green-50 text-green-700"
                    : "border-red-200 bg-red-50 text-red-700"
                }`}
              >
                <span className="text-lg">
                  {message.type === "success" ? "✓" : "!"}
                </span>
                <p>{message.text}</p>
              </div>
            )}
            <form
              onSubmit={handleSubmit}
              className="flex flex-col items-center w-full md:w-fit"
            >
              <div className="input-fields flex flex-col space-y-3 w-full md:w-fit mb-5">
                <Input
                  type="text"
                  placeholder="Full Name"
                  name="fullName"
                  value={formInputs.fullName}
                  onChange={handleInputChange}
                />
                <Input
                  type="email"
                  placeholder="Email"
                  name="email"
                  value={formInputs.email}
                  onChange={handleInputChange}
                />
              </div>
              <Button
                text={loading ? "Joining..." : "Join Now"}
                type="submit"
                className="bg-primary text-white w-49.25"
                disabled={loading}
              />
            </form>
          </div>
        </div>
      </main>
    </>
  );
}
