"use client"

import { Fragment } from "react"
import { useLocale, useTranslations } from "next-intl"

import { Link, usePathname } from "@/src/i18n/navigation"
import { HalftoneMark } from "@/src/components/ui/halftone-mark"
import { LABS_PATH, LOCKUP_MARKUP, LOCKUP_VIEWBOX } from "@/src/components/brand/lockup-markup"
import { MobileMenu, type NavItem } from "@/src/components/layout/mobile-menu"

const links = [
  { href: "/products", key: "products" },
  { href: "/#que-hacemos", key: "services" },
  { href: "/about", key: "about" },
  { href: "/people", key: "people" },
  { href: "/philosophy", key: "philosophy" },
] as const

export function SiteHeader() {
  const t = useTranslations("Navigation")
  const lang = useTranslations("LocaleSwitcher")
  const locale = useLocale()
  const other = locale === "es" ? "en" : "es"
  const pathname = usePathname()
  // Only the home page has a photo behind the header; elsewhere it sits on white.
  const onPhoto = pathname === "/"
  const items: NavItem[] = links.map((link) => ({
    href: link.href,
    label: link.key === "philosophy" ? `“${t(link.key)}”` : t(link.key),
  }))

  return (
      <header className={`${onPhoto ? "absolute inset-x-0 top-0" : "relative"} z-10 flex items-center justify-between p-[clamp(4px,1.5vw,16px)] pr-[clamp(16px,3vw,40px)]`}>
        <Link href="/" className="relative block">
          <HalftoneMark
            source={{ kind: "svg", markup: LOCKUP_MARKUP, viewBox: LOCKUP_VIEWBOX }}
            label="Oniric Labs"
            ink={onPhoto ? "#ffffff" : "#0a0a0b"}
            className="w-[clamp(230px,25vw,420px)]"
          />
          {/* Sits on the artwork, inside HalftoneMark's 24px pad. */}
          <svg
            viewBox={LOCKUP_VIEWBOX.join(" ")}
            aria-hidden="true"
            className={`pointer-events-none absolute top-6 left-6 w-[calc(100%-48px)] ${onPhoto ? "text-white" : "text-[#0a0a0b]"}`}
          >
            <path d={LABS_PATH} fill="currentColor" />
          </svg>
        </Link>
        <div className="ml-auto flex items-center gap-[clamp(16px,2vw,28px)]">
          <nav className={`font-editorial hidden items-baseline gap-x-3 text-[clamp(20px,1.8vw,28px)] leading-tight md:flex ${onPhoto ? "text-white" : "text-[#0a0a0b]"}`}>
            {items.map((item, i) => (
              <Fragment key={item.href}>
                {i > 0 ? (
                  <span aria-hidden="true" className="font-bold">
                    -
                  </span>
                ) : null}
                <Link href={item.href} className="transition-opacity hover:opacity-55 active:opacity-55">
                  {item.label}
                </Link>
              </Fragment>
            ))}
          </nav>
          <div className={`flex items-center gap-[clamp(16px,2vw,28px)] ${onPhoto ? "text-white" : "text-[#0a0a0b]"}`}>
            {/* The other language, on the same page. */}
            <Link
              href={pathname}
              locale={other}
              hrefLang={other}
              lang={other}
              aria-label={lang(`language.${other}`)}
              className="rounded-full border border-current px-3 py-1 font-mono text-[13px] tracking-widest uppercase opacity-80 transition-opacity hover:opacity-100 active:opacity-55"
            >
              {other}
            </Link>
            <MobileMenu items={items} label={t("menu")} light={onPhoto} className="md:hidden" />
          </div>
        </div>
      </header>
  )
}
