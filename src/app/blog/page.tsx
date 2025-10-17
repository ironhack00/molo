import type { Metadata } from "next";
import { BlogTemplate } from "@/components/templates/BlogTemplate";
import { cookies } from 'next/headers';

export async function generateMetadata(): Promise<Metadata> {
  const cookieStore = await cookies();
  const locale = cookieStore.get('NEXT_LOCALE')?.value || 'en';
  const messages = (await import(`../../../messages/${locale}.json`)).default;

  return {
    title: messages.blog.meta.title,
    description: messages.blog.meta.description,
    keywords: ["blog", "artículos", "desarrollo web", "diseño", "programación", "molokaih"],
    openGraph: {
      title: messages.blog.meta.title,
      description: messages.blog.meta.description,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: messages.blog.meta.title,
      description: messages.blog.meta.description,
    },
  };
}

export default function BlogPage() {
  return <BlogTemplate />;
}

