/**
 * Page: Custom
 * Página personalizada con diseño moderno para negocios
 */

import type { Metadata } from "next";
import { CustomTemplate } from "@/components/templates/CustomTemplate";
import { cookies } from 'next/headers';

export async function generateMetadata(): Promise<Metadata> {
  const cookieStore = await cookies();
  const locale = cookieStore.get('NEXT_LOCALE')?.value || 'en';
  const messages = (await import(`../../../messages/${locale}.json`)).default;

  return {
    title: messages.custom.meta.title,
    description: messages.custom.meta.description,
    keywords: ["custom software", "software development", "digital solutions", "web design", "molokaih"],
    openGraph: {
      title: messages.custom.meta.title,
      description: messages.custom.meta.description,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: messages.custom.meta.title,
      description: messages.custom.meta.description,
    },
  };
}

export default function CustomPage() {
  return <CustomTemplate />;
}

