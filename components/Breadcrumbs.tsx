import Link from 'next/link'
import type { Crumb } from '@/lib/seo'

/** Visible breadcrumb trail. Matching BreadcrumbList schema is emitted by the route layout/page. */
export default function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  const all = [{ name: 'Home', path: '/' }, ...crumbs]
  return (
    <nav aria-label="Breadcrumb" style={{ marginBottom: 10 }}>
      <ol style={{ listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: 6, fontSize: 11, color: 'rgba(255,255,255,0.45)', padding: 0, margin: 0 }}>
        {all.map((c, i) => (
          <li key={c.path} style={{ display: 'flex', gap: 6 }}>
            {i < all.length - 1 ? (
              <>
                <Link href={c.path} style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none' }}>{c.name}</Link>
                <span aria-hidden="true">/</span>
              </>
            ) : (
              <span aria-current="page" style={{ color: 'var(--gold)' }}>{c.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
