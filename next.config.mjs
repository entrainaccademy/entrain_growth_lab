import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));

export default {
  turbopack: { root },
  outputFileTracingRoot: root,
  async redirects() {
    return [
      { source: '/blog/kerala-digital-marketing-case-studies', destination: '/blog/why-businesses-choose-entrain-growth-partners', permanent: true },
      { source: '/blog/kerala-digital-marketing-case-studies/', destination: '/blog/why-businesses-choose-entrain-growth-partners', permanent: true },
      { source: '/services/seo', destination: '/seo-company-in-kerala', permanent: true },
      { source: '/services/seo/', destination: '/seo-company-in-kerala', permanent: true },
      { source: '/seo-services-in-kerala', destination: '/seo-company-in-kerala', permanent: true },
      { source: '/seo-services-in-kerala/', destination: '/seo-company-in-kerala', permanent: true },
      { source: '/services/website-design-development', destination: '/web-development-company-kerala', permanent: true },
      { source: '/services/website-design-development/', destination: '/web-development-company-kerala', permanent: true },
      { source: '/services/web-design-development', destination: '/web-development-company-kerala', permanent: true },
      { source: '/services/web-design-development/', destination: '/web-development-company-kerala', permanent: true },
    ];
  },
};
