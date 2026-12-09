import { GalleryVerticalEnd, Target } from "lucide-react";

import { LoginForm } from "@/components/login-form";
import { User_login } from "@/apis/auth";
import { useNavigate } from "react-router";
import { useState } from "react";

export default function LoginPage() {
  const navigate = useNavigate();

  const HandleSbmite = async (e) => {
    e.preventDefault();

    try {
      const formData = Object.fromEntries(new FormData(e.currentTarget));
      const userInfo = await User_login(formData);

      if (userInfo.role === "Client") {
        navigate("/client");
      } else if (userInfo.role === "Technicien") {
        navigate("/technicien");
      }
    } catch (error) {
        console.log(error)
    }
  };

  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <a href="#" className="flex items-center gap-2 font-medium">
            <div className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <GalleryVerticalEnd className="size-4" />
            </div>
            Acme Inc.
          </a>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
          <LoginForm onSubmit={HandleSbmite} />
          </div>
        </div>
      </div>
      <div className="relative hidden bg-muted lg:block">
        <img
          src="/placeholder.svg"
          alt="Image"
          className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
        />
      </div>
    </div>
  );
}
