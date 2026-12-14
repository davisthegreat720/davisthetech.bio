/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  // Bundle the L&D study-guide HTML files with the route that serves them.
  outputFileTracingIncludes: {
    "/l-and-d/[guide]": ["./content/l-and-d/**/*"],
  },
}

export default nextConfig
