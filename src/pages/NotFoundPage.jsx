import { Link } from '../lib/router.jsx'

export default function NotFoundPage({ L }) {
  return (
    <section className="center">
      <h1>{L.notFound}</h1>
      <p className="lead">{L.notFoundText}</p>
      <Link to="/" className="btn btn-primary">{L.home}</Link>
    </section>
  )
}
