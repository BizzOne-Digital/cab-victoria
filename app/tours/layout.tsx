import { pageMeta } from '@/lib/seo'

// Note: this layout also wraps /tours/* pages; they override this metadata with their own.
export const metadata = pageMeta(
  '/tours',
  'Private Victoria City Tours by Car or Van | Book A Cab',
  'See Victoria your way with a private driver: choose your tour length, your stops and your pace. Cars, vans and limo for 1 to 20 guests. Book today.',
  true,
)

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
