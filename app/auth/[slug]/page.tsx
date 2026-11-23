import AuthErrorHandler from "@/components/auth/AuthErrorHandler";
import BackupCodeForm from "@/components/auth/BackupCodeForm";
import EmailVerification from "@/components/auth/EmailVerification";
import LoginForm from "@/components/auth/LoginForm";
import NewPasswordForm from "@/components/auth/NewPasswordForm";
import PhoneLoginForm from "@/components/auth/PhoneLoginForm";
import RegisterForm from "@/components/auth/RegisterForm";
import ResetPasswordForm from "@/components/auth/ResetPasswordForm";
import TwoFAForm from "@/components/auth/TwoFAForm";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

interface Props {
  params: Promise<{
    slug: string;
  }>;
  searchParams: Promise<{
    error?: string;
    token?: string;
  }>;
}

export default async function AuthPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { error, token } = await searchParams;

  switch (slug) {
    case "login":
      return (
        <CardLayout
          title="Login to your account"
          description="Please enter folowing details to login to your account."
          linkText="Don't have an account?"
          linkHref="/auth/register"
          linkHrefText="Register"
        >
          <AuthErrorHandler error={error} />
          <LoginForm />
        </CardLayout>
      );

    case "register":
      return (
        <CardLayout
          title="Create an account"
          description="Please enter folowing details to create an account."
          linkText="Already have an account?"
          linkHref="/auth/login"
          linkHrefText="Login"
        >
          <RegisterForm />
        </CardLayout>
      );

    case "verify":
      if (!error) redirect("/auth/login");
      return (
        <CardLayout
          title={error ? "Error" : "Verify your email"}
          description={
            error ? error : "Please check your email for a verification link."
          }
          linkText="Didn't receive the code?"
          linkHref="/auth/verify"
          linkHrefText="Resend code"
        >
          <EmailVerification />
        </CardLayout>
      );

    case "phone-login":
      return (
        <CardLayout
          title="Login with phone"
          description="Enter your phone number and we'll send a one-time code."
          linkText="Prefer email?"
          linkHref="/auth/login"
          linkHrefText="Login with email"
        >
          <PhoneLoginForm />
        </CardLayout>
      );

    case "reset-password":
      if (token) {
        return (
          <CardLayout
            title="Set a new password"
            description="Enter a new password for your account."
          >
            <NewPasswordForm />
          </CardLayout>
        );
      }
      return (
        <CardLayout
          title={error ? "Reset link invalid" : "Reset your password"}
          description={
            error
              ? "Your reset link is invalid or has expired. Enter your email to get a new one."
              : "Please enter your email to reset your password."
          }
          linkText="Remembered your password?"
          linkHref="/auth/login"
          linkHrefText="Login"
        >
          <ResetPasswordForm />
        </CardLayout>
      );

    case "two-factor-authorization":
      return (
        <CardLayout
          title="Two-factor authorization"
          description="Please enter your verification code"
          linkText="Lost your device?"
          linkHref="/auth/backup-code"
          linkHrefText="Use a backup code"
        >
          <TwoFAForm />
        </CardLayout>
      );

    case "backup-code":
      return (
        <CardLayout
          title="Backup Code"
          description="Please enter your backup code"
          linkText="Have your authenticator app?"
          linkHref="/auth/two-factor-authorization"
          linkHrefText="Use authenticator instead"
        >
          <BackupCodeForm />
        </CardLayout>
      );
    default:
      notFound();
  }
}

const CardLayout = ({
  children,
  title,
  description,
  linkText,
  linkHref,
  linkHrefText,
}: {
  children: React.ReactNode;
  title: string;
  description: string;
  linkText?: string;
  linkHref?: string;
  linkHrefText?: string;
}) => {
  return (
    <Card className="max-w-xl w-full">
      <CardHeader className="flex items-center justify-between border-b">
        <div className="flex flex-col">
          <CardTitle className="text-2xl font-bold">{title}</CardTitle>
          <CardDescription className="text-sm dark:text-white text-slate-500">
            {description}
          </CardDescription>
        </div>
        <Image
          src={"/logo.jpeg"}
          alt="logo"
          width={100}
          height={100}
        />
      </CardHeader>

      <CardContent>{children}</CardContent>

      {linkText && linkHref && linkHrefText && (
        <CardFooter className="flex items-center lg:justify-between justify-center flex-col lg:flex-row gap-2">
          <div className="flex items-center gap-2">
            <span className="text-sm dark:text-white text-slate-500 text-center">
              {linkText}
              <Link
                href={linkHref}
                className=" underline-offset-4 hover:underline"
              >
                {" "}
                {linkHrefText}
              </Link>
            </span>
          </div>

          <Link href="/">
            <Button variant="link" className="flex items-center space-x-2">
              <ArrowLeft size={16} /> Back to home
            </Button>
          </Link>
        </CardFooter>
      )}
    </Card>
  );
};
