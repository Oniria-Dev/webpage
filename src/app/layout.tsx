import type { Metadata } from 'next';
import { SITE_URL } from '../lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Oniric Labs',
    template: '%s | Oniric Labs',
  },
  description: 'Custom software, automation and AI for companies that want to stop running by hand and start growing.',
  openGraph: {
    type: 'website',
    siteName: 'Oniric Labs',
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
  },
};



export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}