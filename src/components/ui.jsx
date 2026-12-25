import { Link } from '../lib/router.jsx'

export function Breadcrumbs({ items, label = 'Breadcrumb' }) {
  return (
    <nav className="crumbs" aria-label={label}>
      <ol>
        {items.map((item, i) => (
          <li key={item.to || item.label}>
            {item.to && i < items.length - 1 ? <Link to={item.to}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function SkeletonBadge({ text }) {
  return <span className="badge badge-skeleton">{text}</span>
}

export function StatusBadge({ status, L }) {
  return status === 'content-ready'
    ? <span className="badge badge-ready">{L.contentReady}</span>
    : <span className="badge badge-planned">{L.planned}</span>
}
