import { SidebarTrigger } from "@/components/ui/sidebar";
import Link from "next/link";
import React from "react";
import Image from "next/image";
import { SearchInput } from "./SearchInput";
import { AuthButton } from "@/modules/auth/ui/components/AuthButton";

export const HomeNavbar = () => {
  return (
    <nav className="fixed top-0 left-0 h-16 bg-white right-0 flex items-center px-2 pr-5 z-50">
      <div className="flex items-center gap-4 w-full">
        {/* Menu and Logo */}
        <div className="flex items-center shrink-0 w-full">
          <SidebarTrigger />
          <Link href="/">
            <div className="p-4 flex items-center gap-1">
              <Image src={"/logo.webp"} height={32} width={32} alt="Logo" />
              <p className="text-xl font-semibold tracking-light">New Tube</p>
            </div>
          </Link>

          {/* Searchbar */}
          <div className="flex-1 flex justify-center max-w-[720px] mx-auto">
            <SearchInput />
          </div>

          <div className="shrink-0 items-center flex gap-4">
            <AuthButton />
          </div>
        </div>
      </div>
    </nav>
  );
};
