import Link from "next/link";
import Image from "@/components/Image";
import { useSelector, useDispatch } from "react-redux";
import { clearMessages } from "@/hooks/chat/controller";
import React, { useEffect, useState, useCallback } from "react";
import { useSession } from "next-auth/react";

type LogoProps = {
  className?: string;
};

const Logo = ({ className }: LogoProps) => {
  const dispatch = useDispatch();
  const { data: session } = useSession();

  const submitNewChatForm = useCallback(() => {
    dispatch(clearMessages());
    }, [dispatch]);

  return (
    <Link
    onClick={submitNewChatForm}
      href="/"
      className={`flex justify-center items-center contrast-[1.5] brightness-[1.2]" /> ${session ? "" : "ml-36 md:!ml-0"}  ${
        className || ""
      }`}
    >
      {/* light mode logo */}
      <Image
        className="dark:hidden block md:w-22 md:h-20"
        src="/images/logo-dark.svg"
        width={150}
        height={48}
        alt="Synapse"
        priority
      />
      {/* Dark Mood logo */}
      <Image
        className="hidden dark:block md:w-22 md:h-24"
        src="/images/logo-light.svg"
        width={150}
        height={48}
        alt="Synapse"
        priority
      />
    </Link>
  );
};

export default Logo;