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
