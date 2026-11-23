"use client";

import { Button } from "@/components/ui/button";
import { signOut } from "@/lib/auth-client";
import { LogOutIcon, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type LogoutButtonProps = React.ComponentProps<typeof Button>;

export const LogoutButton = ({ className, ...props }: LogoutButtonProps) => {
  const [isPending, setIsPending] = useState(false);
  const router = useRouter();

  async function handleClick() {
    if (isPending) return;
    setIsPending(true);

    try {
      await signOut({
        fetchOptions: {
          onSuccess: () => {
            toast.success("You've logged out. See you soon!");
            router.push("/auth/login");
            router.refresh();
          },
          onError: (ctx) => {
            toast.error(ctx.error.message ?? "Failed to log out");
            setIsPending(false);
          },
        },
      });
    } catch {
      // Network failure — onError may not fire
      toast.error("Something went wrong. Please try again.");
      setIsPending(false);
    }
  }

  return (
    <Button
      onClick={handleClick}
      disabled={isPending}
      variant="ghost"
      size="sm"
      className={cn(
        "group/logout w-full justify-start gap-2.5 rounded-lg px-2.5 h-10",
        "text-sidebar-foreground/70 hover:bg-destructive/10 hover:text-destructive",
        "transition-colors duration-200",
        "group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0",
        className,
      )}
      {...props}
    >
      <span className="flex size-8 shrink-0 items-center justify-center rounded-md transition-colors group-hover/logout:bg-destructive/10 group-data-[collapsible=icon]:size-8">
        {isPending ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <LogOutIcon className="size-[18px]" />
        )}
      </span>
      <span className="truncate text-[13px] font-medium group-data-[collapsible=icon]:hidden">
        {isPending ? "Logging out…" : "Logout"}
      </span>
    </Button>
  );
};
