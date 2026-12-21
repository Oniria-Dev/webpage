/// <reference types="react/canary" />
import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Metadata } from "next";
import { Cedula } from "../../../../components/cedula";
import { ProductHighlights, type Highlight } from "../../../../components/product/product-highlights";
import { ProductLinks } from "../../../../components/product/product-links";
import { ProductLogo } from "../../../../components/product/product-logo";
import { ProductArt } from "../../../../components/product/product-art";
import { FeatureGrid, type Feature } from "../../../../components/product/feature-grid";
import { RevealOnScroll } from "../../../../components/reveal-on-scroll";
import { Section, plain } from "../../../../components/section";
import { products } from "../../../../lib/products";

type Props = { params: Promise<{ locale: string; slug: string }> };

const gutter = "px-[calc(clamp(4px,1.5vw,16px)+24px)]";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!products.some((p) => p.slug === slug)) return {};
  const t = await getTranslations({ locale, namespace: `Products.items.${slug}` });

  return {
    title: t('name'),
    description: t('tagline'),
  };
}

// The product as a room of its own: its poster full-bleed with its Cedula, then
// who it is for and what it solves, then its features as a bento grid.
export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  const t = await getTranslations("Products");
  const item = `items.${product.slug}` as const;
  const name = t(`${item}.name`);

  return (
    <main className="bg-white text-[#0a0a0b]">
      <figure>
        {/* The poster on /products morphs into this one (ProductRoom). */}
        <ViewTransition name={`shot-${product.slug}`} default="none" share="product-shot">
          <ProductArt product={product} />
        </ViewTransition>
        <div className={`relative z-10 -mt-8 ${gutter}`}>
          <Cedula
            as="figcaption"
            name={name}
            medium={`${t(`${item}.category`)}, ${product.year}`}
            origin="Quito, Ecuador"
            className="max-w-full text-[24px]"
          />
        </div>
      </figure>

      <div className={`${gutter} pt-[clamp(48px,6vw,96px)]`}>
        <h1 className="font-editorial flex items-center gap-[0.3em] text-[clamp(44px,6.4vw,112px)] leading-[0.98] font-bold tracking-normal">
          <ProductLogo product={product} className="size-[0.8em]" />
          {name}
        </h1>
        <p className="mt-6 max-w-[40ch] text-[clamp(20px,1.8vw,26px)] leading-snug">{t(`${item}.tagline`)}</p>
        <p className="mt-4 max-w-[60ch] text-[clamp(17px,1.3vw,19px)] leading-relaxed">{t(`${item}.description`)}</p>
        <ProductLinks product={product} name={name} className="mt-10" />
        <ProductHighlights items={t.raw(`${item}.highlights`) as Highlight[]} className="mt-[clamp(64px,8vw,120px)]" />
      </div>

      {/* Who it is for and what it solves, as two statements. */}
      <div className={`${gutter} grid gap-[clamp(32px,4vw,64px)] pt-[clamp(120px,14vw,220px)] md:grid-cols-2`}>
        {(["forWhom", "solves"] as const).map((key) => (
          <p key={key} data-reveal className="font-editorial text-[clamp(24px,2.4vw,36px)] leading-[1.15]">
            {t(`${item}.${key}`)}
          </p>
        ))}
      </div>

      {/* What it does, as a bento grid on the black field. */}
      <Section title={t.rich("includes.title", plain)} className="mt-[clamp(120px,14vw,220px)] bg-[#0a0a0b] text-white">
        <FeatureGrid product={product} features={t.raw(`${item}.features`) as Feature[]} />
      </Section>
      <RevealOnScroll />
    </main>
  );
}
