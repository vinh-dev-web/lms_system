import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/lib/i18n/request.ts");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  sassOptions: {
    includePaths: ["./src/styles"],
    prependData: `@import "src/styles/variables.scss";`,
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },

  experimental: {
    appDir: true,
    optimizePackageImports: ["lucide-react"],
  },

  // i18n: {
  //   locales: ['en', 'vi'],
  //   defaultLocale: 'vi',
  // },
};

// Xuất cấu hình, đã bọc với plugin next-intl
export default withNextIntl(nextConfig);
