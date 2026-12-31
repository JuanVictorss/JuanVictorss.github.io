import type { NextConfig } from 'next'

const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  // Os idiomas têm layouts raiz separados (cada um com seu <html lang>).
  experimental: { globalNotFound: true },
}

export default config
