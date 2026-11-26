import { Link } from 'react-router-dom'

export function Logo() {
  return (
    <Link to="/" className="brand" aria-label="Keys home">
      <img className="brand-logo" src="/keys-logo.png" alt="Keys" draggable={false} />
    </Link>
  )
}
