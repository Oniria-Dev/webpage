import {NextConfig} from 'next';
import createNextIntlPlugin from 'next-intl/plugin';
 
const nextConfig: NextConfig = {
  output: 'standalone',
  // React's <ViewTransition>: the product card on /products morphs into its page.
  experimental: { viewTransition: true },

  // Pages removed in the 2026 redesign; keeps indexed links from 404ing.
  async redirects() {
    const removed = ['solutions', 'contact', 'education/:path*', 'process/:path*'].map((path) => ({
      source: `/:locale(en|es)/${path}`,
      destination: '/:locale',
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
