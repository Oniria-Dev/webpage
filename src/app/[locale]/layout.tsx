import "./globals.css"
import type { Metadata, Viewport } from "next";
import {notFound} from 'next/navigation';
import {hasLocale, NextIntlClientProvider} from 'next-intl';
import {routing} from '../../i18n/routing';
import { SiteHeader } from '@/src/components/layout/site-header';
import Footer from '@/src/components/layout/footer';
import { MachineView } from '@/src/components/layout/machine-view';
import { ModeToggle } from '@/src/components/layout/mode-toggle';
import { IBM_Plex_Mono, Imbue, Inter_Tight, VT323 } from "next/font/google"
import { ThemeProvider } from "../../components/theme-provider"
import { cn } from "../../lib/utils";

// Old-terminal face for the MACHINE side of the mode toggle.
const fontCli = VT323({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-vt323",
})

// Condensed display serif with a real bold: 700 for titles, 400 for display
// text. Variable on weight and optical size, so big sizes draw the display cut.
const fontSerif = Imbue({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-imbue",
})

// The site's text face. Neutral tight grotesk standing in for the Teenage
// Engineering bag lettering, whose actual face isn't public.
const fontGrotesk = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-inter-tight",
})

// Catalogue labels on the products: inventory code, stack, category.
const fontLabel = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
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
    <html lang={locale} data-scroll-behavior="smooth" className={cn("antialiased font-sans", fontCli.variable, fontSerif.variable, fontGrotesk.variable, fontLabel.variable)} suppressHydrationWarning>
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
