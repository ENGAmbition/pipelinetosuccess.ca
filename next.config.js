/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { hostname: "lh3.googleusercontent.com" },
      { hostname: "fgg5lrporntnbunc.public.blob.vercel-storage.com" },
    ],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "5mb",
    },
  },

  rewrites: async () => {
    return [
      {
        source: "/terms-of-service",
        destination: "/PipelineTermsOfUse.html",
      },
      {
        source: "/privacy-policy",
        destination: "/PipelinePrivacyPolicy.html",
      },
    ];
  },
};

module.exports = nextConfig;
