import { MetadataRoute } from "next";
import { routing } from "../i18n/routing";
import { SITE_URL, languages, paths } from "../lib/seo";

// No lastModified: a build date on every URL is a false signal, and Google
// ignores priority and changeFrequency.
export default function sitemap(): MetadataRoute.Sitemap {
  return routing.locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${SITE_URL}/${locale}${path}`,
      alternates: { languages: languages(path) },
    }))
  );
}
