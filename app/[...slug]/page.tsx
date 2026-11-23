import AboutPage from "@/components/home/AboutPage";
import ContactMe from "@/components/home/ContactMe";
import PrivacyPage from "@/components/home/PrivacyPage";
import TermsPage from "@/components/home/TermsPage";
import ProductsPage from "@/components/home/ProductsPage";
import ProductsCategory from "@/components/home/ProductsCategory";
import SingleProductPage from "@/components/home/SingleProductPage";

import { getProductBySlug } from "@/actions/product";
import { getBlogBySlug } from "@/actions/blog";
import { notFound } from "next/navigation";
import BlogsPage from "@/components/home/BlogsPage";
import SingleBlogPage from "@/components/home/SingleBlogPage";
import BecomeDealer from "@/components/become-a-dealer/BecomeDealer";

export default async function NecessaryPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;

  const joinPath = slug.join("/");

  switch (joinPath) {
    case "privacy":
      return <PrivacyPage />;

    case "terms":
      return <TermsPage />;

    case "contact":
      return <ContactMe />;

    case "about":
      return <AboutPage />;

    case "products":
      return <ProductsPage />;

    case "products/category":
      return <ProductsCategory />;

    case "blogs":
      return <BlogsPage />;

    case "become-a-dealer":
      return <BecomeDealer />;
  }

  if (slug.length === 2 && slug[0] === "products") {
    const productSlug = slug[1];

    const product = await getProductBySlug(productSlug);

    return <SingleProductPage product={product.data} />;
  }

  if (slug.length === 2 && slug[0] === "blogs") {
    const blogSlug = slug[1];

    const blog = await getBlogBySlug(blogSlug);

    return <SingleBlogPage blog={blog.data} />;
  }

  return notFound();
}
