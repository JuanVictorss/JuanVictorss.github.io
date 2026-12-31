import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

const config = [
  { ignores: ['.next/**', 'out/**', 'next-env.d.ts'] },
  ...nextVitals,
  ...nextTs,
  // O export estático não otimiza imagens; usamos <img> com srcset em WebP.
  { rules: { '@next/next/no-img-element': 'off' } },
]

export default config
