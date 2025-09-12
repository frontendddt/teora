// /** @type {import('next').NextConfig} */
// const nextConfig = {};

// export default nextConfig;

// const nextConfig = {
//   images: { unoptimized: true },
//   output: 'export', 
// };

// export default nextConfig;

// const nextConfig = {
//   images: { unoptimized: true },
// };

// export default nextConfig;

import { dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const nextConfig = {
  images: {
    unoptimized: true,
  },
  outputFileTracingRoot: __dirname, 
};

export default nextConfig;