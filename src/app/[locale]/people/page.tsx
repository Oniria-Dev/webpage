import { use } from "react";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Metadata } from "next";

import { Cedula } from "@/src/components/cedula";
import { RevealOnScroll } from "@/src/components/reveal-on-scroll";
import { plain } from "@/src/components/section";
import { Link } from "@/src/i18n/navigation";
import { people, works } from "@/src/lib/people";
import { pageMetadata } from "@/src/lib/seo";

const gutter = "px-[calc(clamp(4px,1.5vw,16px)+24px)]";
// Raw links, as in the footer: the site's one nod to the plain web.
const rawLink = "underline decoration-1 underline-offset-4 transition-opacity hover:opacity-55 active:opacity-55";

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "People.Metadata" });

  return pageMetadata({
    locale,
    path: "/people",
    title: t("title"),
    description: t("description"),
  });
}

// The people behind Oniric, each with a red Cedula for their role and the work
// they have shipped, so a client sees who builds and a recruiter sees each one.
export default function PeoplePage({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale(use(params).locale);
  const t = useTranslations("People");

  return (
    <main className="bg-white pt-[clamp(32px,5vw,80px)] text-[#0a0a0b]">
      <div className={gutter}>
        <h1 className="font-editorial text-[clamp(44px,6.4vw,112px)] leading-[0.98] font-bold tracking-normal">
          {t.rich("title", plain)}
        </h1>
        <p className="mt-8 max-w-[52ch] text-[clamp(18px,1.5vw,22px)] leading-snug">{t("lead")}</p>
      </div>

      {/* role="list": Safari drops list semantics from an ol without markers. */}
      <ol role="list" className="mt-[clamp(80px,10vw,160px)] flex flex-col gap-[clamp(96px,12vw,200px)]">
        {people.map((person) => (
          <li key={person.slug} id={person.slug} className="scroll-mt-20">
            <article aria-labelledby={`${person.slug}-name`}>
              <div className={`grid gap-x-8 gap-y-6 md:grid-cols-12 ${gutter}`}>
                <div className="md:col-span-7">
                  <h2
                    id={`${person.slug}-name`}
                    data-reveal
                    className="font-editorial text-[clamp(44px,8vw,140px)] leading-[0.95] font-bold tracking-normal"
                  >
                    {t(`items.${person.slug}.name`)}
                  </h2>
                  <div data-reveal className="mt-5">
                    <Cedula className="text-[24px]">{t(`items.${person.slug}.role`)}</Cedula>
                  </div>
                </div>
                <div data-reveal className="text-[clamp(18px,1.5vw,22px)] leading-snug md:col-span-5 md:pt-[0.6em]">
                  <p className="max-w-[46ch]">{t(`items.${person.slug}.bio`)}</p>
                  <p className="mt-5 flex flex-wrap gap-x-5 text-base">
                    <a href={person.github} target="_blank" rel="noopener noreferrer" className={rawLink}>
                      GitHub
                    </a>
                  </p>
                </div>
              </div>

              {/* The work, on black, like the product index on the home page. */}
              <section
                aria-label={`${t("work")}: ${t(`items.${person.slug}.name`)}`}
                className="mt-[clamp(40px,5vw,80px)] bg-[#0a0a0b] py-[clamp(32px,4vw,64px)] text-white"
              >
                <p className={`text-base text-white/60 ${gutter}`}>{t("work")}</p>
                <ul role="list" className="mt-4">
                  {person.works.map((slug) => {
                    const work = works[slug];
                    const external = work.href.startsWith("http");
                    const body = (
                      <>
                        <span className="font-editorial col-span-12 text-[clamp(30px,4.4vw,76px)] leading-[0.98] font-bold md:col-span-6">
                          {t(`works.${slug}.name`)}
                        </span>
                        <span className="col-span-12 text-[clamp(17px,1.3vw,19px)] leading-snug md:col-span-6">
                          <span className="block">
                            {t(`works.${slug}.kind`)} · {work.year}
                          </span>
                          <span className="mt-1 block text-white/70 group-hover/work:text-[#0a0a0b]/70 group-focus-visible/work:text-[#0a0a0b]/70">{t(`works.${slug}.description`)}</span>
                          <span className="mt-1 block font-mono text-sm text-white/50 group-hover/work:text-[#0a0a0b]/50 group-focus-visible/work:text-[#0a0a0b]/50">{t(`works.${slug}.stack`)}</span>
                        </span>
                      </>
                    );
                    const row = `group/work grid grid-cols-12 items-baseline gap-x-6 gap-y-2 py-[clamp(14px,1.6vw,26px)] transition-colors hover:bg-white hover:text-[#0a0a0b] focus-visible:bg-white focus-visible:text-[#0a0a0b] ${gutter}`;
                    return (
                      <li key={slug} data-reveal className="border-t border-white/15 last:border-b">
                        {external ? (
                          <a href={work.href} target="_blank" rel="noopener noreferrer" className={row}>
                            {body}
                          </a>
                        ) : (
                          <Link href={work.href} className={row}>
                            {body}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </section>
            </article>
          </li>
        ))}
      </ol>

      {/* The close speaks to both readers: a client with a project, a team hiring. */}
      <section className="mt-[clamp(96px,12vw,200px)] bg-[#0a0a0b] text-white">
        <a
          href="mailto:info@oniric-labs.com"
          className={`group block py-[clamp(96px,12vw,200px)] ${gutter}`}
        >
          <span
            data-reveal
            className="font-editorial block text-[clamp(40px,7vw,120px)] leading-[0.95] font-bold tracking-normal md:max-w-[18ch]"
          >
            {t("contact")}
          </span>
          <span
            data-reveal
            className="mt-[clamp(24px,3vw,48px)] block text-[clamp(18px,1.5vw,22px)] underline decoration-1 underline-offset-4 group-hover:no-underline"
          >
            info@oniric-labs.com
          </span>
        </a>
      </section>
      <RevealOnScroll />
    </main>
  );
}
