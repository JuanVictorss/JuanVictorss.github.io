import type { ReactNode } from 'react'
import { metadataFor, Shell } from '../shell'

export { viewport } from '../shell'
export const metadata = metadataFor('en')

export default function Layout({ children }: { children: ReactNode }) {
  return <Shell lang="en">{children}</Shell>
}
