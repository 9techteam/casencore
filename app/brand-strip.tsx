import Link from 'next/link';
import { products } from './products/catalog';

const catalogBrands = new Set(products.map(({ brand }) => brand));

const hardwareBrands = [
  { name: 'AMD', role: 'Ryzen Processors' },
  { name: 'Intel', role: 'Core Processors' },
  { name: 'NVIDIA', role: 'GeForce RTX GPUs' },
  { name: 'ASUS', role: 'Motherboards & GPUs' },
  { name: 'MSI', role: 'Boards & Graphics' },
  { name: 'Gigabyte', role: 'Boards & Graphics' },
  { name: 'Corsair', role: 'Memory, PSUs & Cases' },
  { name: 'Samsung', role: 'NVMe SSD Storage' },
  { name: 'Kingston', role: 'Memory & Storage' },
  { name: 'NZXT', role: 'Cases & Cooling' },
  { name: 'DeepCool', role: 'Air & Liquid Cooling' },
  { name: 'Seasonic', role: 'Power Supplies' },
] as const;

export function BrandStrip() {
  return (
    <section className="shell home-section brands-section" id="brands" aria-labelledby="brands-title">
      <div className="section-heading">
        <div>
          <p className="business-label">Multi-brand builds</p>
          <h2 id="brands-title">Global brands &amp; value options.</h2>
        </div>
        <p>
          Whether you want flagship Tier-1 hardware or a budget-optimized value build, we quote exact models with clear warranty terms.
        </p>
      </div>

      <ul className="brands-grid" aria-label="Supported hardware brands">
        {hardwareBrands.map(({ name, role }) => {
          const inCatalog = catalogBrands.has(name);
          const href = inCatalog ? `/products?brand=${encodeURIComponent(name)}` : '/consultation';
          return (
            <li key={name}>
              <Link className="brand-tile" href={href}>
                <strong>{name}</strong>
                <span>{role}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
