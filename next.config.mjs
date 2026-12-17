/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  async redirects() {
    return [
      // The project was renamed from "Kanba" to its correct name, "Kanbas".
      {
        source: '/projects/kanba',
        destination: '/projects/kanbas',
        permanent: true,
      },
      // The "Construction Analytics" project was renamed to "Vizbana".
      {
        source: '/projects/construction-analytics',
        destination: '/projects/vizbana',
        permanent: true,
      },
      {
        source: '/constructionAnalytics/construction-analytics.png',
        destination: '/vizbana/vizbana.png',
        permanent: true,
      },
      {
        source: '/constructionAnalytics/Construction_Analytics_Case_Study.pdf',
        destination: '/vizbana/Vizbana_Case_Study.pdf',
        permanent: true,
      },
      {
        source: '/vizbana/Construction_Analytics_Case_Study.pdf',
        destination: '/vizbana/Vizbana_Case_Study.pdf',
        permanent: true,
      },
      {
        source: '/Construction_Analytics_Case_Study.pdf',
        destination: '/vizbana/Vizbana_Case_Study.pdf',
        permanent: true,
      },
      {
        source: '/constructionAnalytics/:path*',
        destination: '/vizbana/:path*',
        permanent: true,
      },
      // The "Health & Wellness" project page and images moved to "NurKin".
      {
        source: '/projects/health-wellness',
        destination: '/projects/nurkin',
        permanent: true,
      },
      // The old case study PDF (removed in December 2026) now points to the current one.
      {
        source: '/Health-Wellness_Case_Study.pdf',
        destination: '/nurkin/NurKin-UX-Case-Study.pdf',
        permanent: true,
      },
      {
        source: '/healthWellness/Dashboard.png',
        destination: '/nurkin/dashboard.png',
        permanent: true,
      },
      {
        source: '/healthWellness/:path*',
        destination: '/nurkin/:path*',
        permanent: true,
      },
      // The Websites page was removed; send old links to the projects list.
      {
        source: '/websites',
        destination: '/projects',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
