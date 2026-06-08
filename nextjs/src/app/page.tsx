import Link from 'next/link';
import { getRevalidateSeconds, getGraphQLEndpoint } from '@/lib/graphql/client';
import { checkGraphQLHealth } from '@/lib/services/content';
import { starterConfig } from '../../starter.config';

export const revalidate = 60;

export default async function StarterHomePage() {
  const health = await checkGraphQLHealth();

  return (
    <>
      <section className="hero container">
        <h1>Ship decoupled WordPress in hours</h1>
        <p>{starterConfig.description}</p>
        <div className="feature-list">
          {starterConfig.features.map((feature) => (
            <span key={feature} className="chip">{feature}</span>
          ))}
        </div>
      </section>

      <section className="container grid-3">
        <div className="card">
          <h3>GraphQL Status</h3>
          <span className={`status ${health.ok ? 'status--ok' : 'status--warn'}`}>
            {health.ok ? '● Connected' : '○ Offline'}
          </span>
          <p style={{ marginTop: '0.75rem' }}>
            {health.ok ? `CMS: ${health.message}` : health.message}
          </p>
          <pre className="code">{getGraphQLEndpoint()}</pre>
        </div>

        <div className="card">
          <h3>Rendering Strategy</h3>
          <p>SSG at build time + ISR every {getRevalidateSeconds()}s. On-demand revalidation via WordPress save hook.</p>
          <pre className="code">{`export const revalidate = ${getRevalidateSeconds()};`}</pre>
        </div>

        <div className="card">
          <h3>Quick Start</h3>
          <p>Clone, configure env, run Docker Compose — done.</p>
          <pre className="code">{`cp .env.example .env\ndocker compose up --build`}</pre>
        </div>
      </section>

      <section className="container" style={{ paddingBottom: '3rem' }}>
        <h2>Example Routes</h2>
        <div className="feature-list">
          <Link href="/posts" className="chip">/posts</Link>
          <span className="chip">/posts/[slug]</span>
          <span className="chip">/[page-slug]</span>
          <span className="chip">/api/revalidate</span>
        </div>
      </section>
    </>
  );
}
