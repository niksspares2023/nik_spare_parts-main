"use client";

import { FcGoogle } from "react-icons/fc";
import { RiLoader2Fill } from "react-icons/ri";
import { signIn } from "@/lib/auth-client";
import { useState } from "react";
import { Button } from "../ui/button";

const providerDetails = {
  google: {
    name: "Google",
    icon: FcGoogle,
  },
};

interface OAuthLoginProps {
  provider: "google";
  signUp?: boolean;
}

export default function OAuthLogin({ provider, signUp }: OAuthLoginProps) {
  const [isPending, setIsPending] = useState(false);

  const { name: providerName, icon: Icon } = providerDetails[provider];

  const handleClick = async () => {
    setIsPending(true);

    await signIn.social({
      provider,
      callbackURL: "/dashboard",
      errorCallbackURL: "/auth/login",
      disableRedirect: false,
    });

    setIsPending(false);
  };

  const actionText = signUp ? "Up" : "In";

  return (
    <Button
      onClick={handleClick}
      disabled={isPending}
      className="w-full  hidden items-center justify-center gap-2"
      variant={"outline"}
      size="default"
    >
      {isPending ? (
        <RiLoader2Fill className="h-4 w-4 animate-spin" />
      ) : (
        <Icon className="h-4 w-4" />
      )}
      <span>
        Sign {actionText} with {providerName}
      </span>
    </Button>
  );
}
