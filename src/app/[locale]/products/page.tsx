import { use } from "react";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Metadata } from "next";
import { ProductRoom } from "../../../components/product-room";
import { ProductLogo } from "../../../components/product/product-logo";
import { products } from "../../../lib/products";
import { em } from "../../../components/section";
import { RevealOnScroll } from "../../../components/reveal-on-scroll";
import { pageMetadata } from "../../../lib/seo";

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {

  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Products.Metadata' });

  return pageMetadata({
    locale,
    path: "/products",
    title: t('title'),
    description: t('description'),
  });
}

export default function ProductsPage({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale(use(params).locale);
  const t = useTranslations("Products");

  return (
    <main className="pb-16 md:pb-24">
      <div className="grid gap-y-12 px-[calc(clamp(4px,1.5vw,16px)+24px)] pt-16 pb-[clamp(64px,8vw,128px)] md:grid-cols-12 md:gap-x-8 md:pt-24">
        <div className="md:col-span-7">
          <h1 className="font-editorial max-w-[18ch] text-[clamp(40px,6.4vw,112px)] leading-[0.98] font-bold tracking-normal">{t.rich("title", em)}</h1>
          <p className="mt-6 max-w-[52ch] text-[clamp(18px,1.5vw,22px)] leading-snug">{t("intro")}</p>
        </div>
        {/* The room's index: a jump to each piece, with its mark. */}
        <ol role="list" className="flex flex-col self-end border-t border-current/15 md:col-span-4 md:col-start-9">
          {products.map((product) => (
            <li key={product.slug} className="border-b border-current/15">
              <a href={`#${product.slug}`} className="group flex items-center gap-4 py-4 text-[clamp(18px,1.5vw,22px)]">
                <span className="font-label text-[13px] whitespace-nowrap opacity-60">{product.code}</span>
                <ProductLogo product={product} className="size-8" />
                <span className="font-label text-[1.2em] leading-none font-medium">{t(`items.${product.slug}.name`)}</span>
                <span aria-hidden="true" className="ml-auto transition-transform group-hover:translate-y-1">↓</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
      <ProductRoom />
      <RevealOnScroll />
    </main>
  );
}
