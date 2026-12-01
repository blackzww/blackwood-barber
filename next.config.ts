import type { NextConfig } from 'next';

const configuracao: NextConfig = {
  output: 'export',
  basePath: '/blackwood-barber',
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  devIndicators: false
};

export default configuracao;
