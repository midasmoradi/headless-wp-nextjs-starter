import Link from 'next/link';
import { starterConfig } from '../../../starter.config';

export function SiteHeader() {
  return (
    <header className="shell-header">
      <div className="container shell-header__inner">
        <Link href="/" className="brand">
          Headless<em>WP</em> Starter
        </Link>
        <nav className="nav">
          <Link href="/posts">Posts</Link>
          <a href={starterConfig.links.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={starterConfig.links.docs} target="_blank" rel="noreferrer">
            Docs
          </a>
        </nav>
      </div>
    </header>
  );
}
