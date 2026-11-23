import SettingsManagement from "@/components/dashboard/settings/SettingsManagement";
import UserManagement from "@/components/dashboard/user-management/UserManagement";
import MediaManagement from "@/components/dashboard/media/MediaManagement";
import ContactManagement from "@/components/dashboard/contacts/ContactManagement";
import { Session } from "@/lib/auth";
import { notFound, redirect } from "next/navigation";
import CategoryManagement from "@/components/dashboard/category/CategoryManagement";
import ProductManagement from "@/components/dashboard/product/ProductManagement";
import ProductInquiryManagement from "@/components/dashboard/product-inquiry/ProductInquiryManagement";
import DealerInquiryManagement from "@/components/dashboard/dealer-inquiry/DealerInquiryManagement";
import BlogManagement from "@/components/dashboard/blog/BlogManagement";
import LoginLogs from "@/components/dashboard/user-management/LoginLogs";

interface Props {
  params: Promise<{
    slug: string[];
  }>;
}

export default async function DashboardPage({ params }: Props) {
  const { slug } = await params;
  const session = await Session();

  const route = slug.join("/");

  switch (route) {
    case "user-management":
      if (session?.user.role !== "SUPERADMIN") {
        return redirect("/dashboard");
      }
      return <UserManagement session={session} />;

    case "settings":
      return <SettingsManagement session={session} />;

    case "media-management":
      return <MediaManagement />;

    case "contacts":
      return <ContactManagement />;

    case "category":
      return <CategoryManagement />;

    case "product":
      return <ProductManagement />;

    case "product-inquiry":
      return <ProductInquiryManagement />;

    case "dealer-inquiries":
      return <DealerInquiryManagement />;

    case "blog":
      return <BlogManagement />;

    case "login-logs":
      return <LoginLogs />;

    default:
      return notFound();
  }
}
