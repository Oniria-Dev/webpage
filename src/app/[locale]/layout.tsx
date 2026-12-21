import "./globals.css"
import type { Metadata, Viewport } from "next";
import {notFound} from 'next/navigation';
import {hasLocale, NextIntlClientProvider} from 'next-intl';
import {routing} from '../../i18n/routing';
import { SiteHeader } from '@/src/components/layout/site-header';
import Footer from '@/src/components/layout/footer';
import { MachineView } from '@/src/components/layout/machine-view';
import { ModeToggle } from '@/src/components/layout/mode-toggle';
import { Geist, Geist_Mono, Instrument_Serif, VT323 } from "next/font/google"
import { ThemeProvider } from "../../components/theme-provider"
import { cn } from "../../lib/utils";

// Old-terminal face for the MACHINE side of the mode toggle.
const fontCli = VT323({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-vt323",
})

// Type option B: a light, regular-weight serif for big titles only, so the
// editorial voice stays without the heavy condensed bold. Geist for the rest.
const fontSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument-serif",
})

const fontGeist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
})

const fontGeistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

type Props = {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0B" },
  ],
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isEs = locale === "es";
  return {
    alternates: {
      canonical: `https://oniriasolutions.com/${locale}`,
      languages: {
        en: "https://oniriasolutions.com/en",
        es: "https://oniriasolutions.com/es",
      },
    },
    openGraph: {
      locale: isEs ? "es_EC" : "en_US",
      alternateLocale: isEs ? ["en_US"] : ["es_EC"],
    },
  };
}

export default async function LocaleLayout({children, params}: Props) {
  // Ensure that the incoming `locale` is valid
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html lang={locale} data-scroll-behavior="smooth" className={cn("antialiased font-sans", fontCli.variable, fontSerif.variable, fontGeist.variable, fontGeistMono.variable)} suppressHydrationWarning>
      <body>
        <ThemeProvider forcedTheme="light">
            <NextIntlClientProvider>
                {/* The toggle swaps these two by setting <html data-mode>. */}
                <div className="machine:hidden">
                    <SiteHeader/>
                    {children}
                    <Footer/>
                </div>
                <MachineView/>
                <ModeToggle className="fixed right-[clamp(16px,3vw,40px)] bottom-[clamp(16px,3vw,40px)] z-50"/>
            </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
