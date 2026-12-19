/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
import "./src/env.js";

/** @type {import("next").NextConfig} */
const config = {
    images: {
        remotePatterns: [
          {
            protocol: 'https',
            hostname: '0m7zywkdga.ufs.sh',
          },{
            protocol: 'https',
            hostname: 'wch957nrmt.ufs.sh',
          },         
        ],
      },
    // Detour was listed as "QR Code Generator" at /work/qr-code.
    async redirects() {
      return [
        { source: "/work/qr-code", destination: "/work/detour", permanent: true },
        { source: "/tr/work/qr-code", destination: "/tr/work/detour", permanent: true },
      ];
    },
};

export default config;
