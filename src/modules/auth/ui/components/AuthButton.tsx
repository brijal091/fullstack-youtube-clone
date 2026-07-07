"use client";

import { Button } from "@/components/ui/button";
import { Show, SignInButton, UserButton } from "@clerk/nextjs";
import { UserCircleIcon } from "lucide-react";
import React from "react";

export const AuthButton = () => {
  return (
    <>
      <Show when={"signed-in"}>
        <SignInButton mode="modal">
          <UserButton />
        </SignInButton>
      </Show>
      <Show when={"signed-out"}>
        <SignInButton mode="modal">
          <Button
            variant="outline"
            className="p-2 text-sm font-medium text-blue-600 hover:text-blue-500 border-blue-500/2 rounded-full shadow-none [&_svg: size-4]"
          >
            <UserCircleIcon />
            Sign in
          </Button>
        </SignInButton>
      </Show>
    </>
  );
};
