import {NextConfig} from 'next';
import createNextIntlPlugin from 'next-intl/plugin';
 
const nextConfig: NextConfig = {
  output: 'standalone',
  // React's <ViewTransition>: the product card on /products morphs into its page.
  experimental: { viewTransition: true },

  // Pages removed in the 2026 redesign; keeps indexed links from 404ing.
  async redirects() {
    // Each goes to the page that took over its content; Google treats a
    // redirect to an unrelated page as a 404.
    const removed = [
      ['solutions', ''],
      ['contact', ''],
      ['education/:path*', ''],
      ['process/:path*', '/about'],
    ].map(([from, to]) => ({
      source: `/:locale(en|es)/${from}`,
      destination: `/:locale${to}`,
      permanent: true,
    }));

    // Oniric became Oniric Studio when the company took the Oniric name.
    const renamed = {
      source: '/:locale(en|es)/products/oniric',
      destination: '/:locale/products/oniric-studio',
      permanent: true,
    };

    return [...removed, renamed];
  },
};
 
const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
