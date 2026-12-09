import Image from 'next/image';
import Link from 'next/link';

const categories = [
  { slug: 'graphics-card', name: 'Graphics cards', description: 'Gaming, 3D rendering, and GPU accelerated editing.' },
  { slug: 'processor', name: 'Processors', description: 'Pick the right CPU for your apps and workload.' },
  { slug: 'motherboard', name: 'Motherboards', description: 'Match your CPU socket, memory, and expansion needs.' },
  { slug: 'memory', name: 'Memory', description: 'Find the right RAM capacity and type for your system.' },
  { slug: 'storage', name: 'Storage', description: 'Make room for games, projects, and everyday files.' },
  { slug: 'power-supply', name: 'Power supplies', description: 'Choose the wattage and connectors your build needs.' },
] as const;

export function ComponentShowcase({ whatsappNumber }: { whatsappNumber: string | null }) {
  return (
    <section className="shell home-section" id="components" aria-labelledby="components-title">
      <div className="section-heading">
        <h2 id="components-title">Inside the build.</h2>
        <p>Upgrading one part or planning a whole build? Explore the parts we can help you choose.</p>
      </div>
      <ul className="component-grid">
        {categories.map(({ slug, name, description }) => (
          <li className="component-card" key={slug}>
            <div className="component-image">
              <Image
                src={`/components/${slug}.webp`}
                alt=""
                fill
                sizes="(min-width: 1360px) 410px, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 95vw"
              />
            </div>
            <div className="component-copy">
              <h3>{name}</h3>
              <p>{description}</p>
              <Link href={`/products?category=${slug}`}>Browse {name.toLowerCase()}</Link>
              {whatsappNumber && (
                <a href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hi CaseNCore, I’d like to ask about ${name.toLowerCase()}.`)}`}>
                  Ask about {name.toLowerCase()}
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
