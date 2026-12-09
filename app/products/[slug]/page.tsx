import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { productInquiryLink } from '../../contact';
import { categories, findProduct, products, type Category } from '../catalog';
import '../catalog.css';
import './product-detail.css';

type Props = { params: Promise<{ slug: string }> };

const relatedCategories: Record<Category, readonly Category[]> = {
  'graphics-card': ['power-supply', 'case'],
  processor: ['motherboard', 'memory'],
  motherboard: ['processor', 'memory', 'storage'],
  memory: ['motherboard', 'processor'],
  storage: ['motherboard', 'case'],
  'power-supply': ['graphics-card', 'case'],
  case: ['motherboard', 'graphics-card', 'power-supply'],
};

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = findProduct((await params).slug);
  if (!product) return {};

  return {
    title: `${product.brand} ${product.name} | CaseNCore`,
    description: product.description,
    alternates: { canonical: `/products/${product.slug}` },
  };
}

export default async function ProductDetailsPage({ params }: Props) {
  const product = findProduct((await params).slug);
  if (!product) notFound();

  const category = categories[product.category];
  const name = `${product.brand} ${product.name}`;
  const inquiryUrl = productInquiryLink(name);
  const related = products.filter((item) => item.slug !== product.slug && relatedCategories[product.category].includes(item.category)).slice(0, 3);

  return (
    <main className="shell catalog-page product-detail" id="main">
      <nav className="catalog-breadcrumb product-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/products">Products</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/products?category=${product.category}`}>{category.name}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <header className="product-intro">
        <figure className="product-figure">
          <div className="product-visual">
            <Image src={category.image} alt="" fill preload sizes="(min-width: 1360px) 620px, (min-width: 1024px) 46vw, 95vw" />
          </div>
          <figcaption>Category illustration</figcaption>
        </figure>
        <div className="product-overview">
          <p className="catalog-category">{category.name}</p>
          <h1>{name}</h1>
          <p className="product-description">{product.description}</p>
          <dl className="product-highlights">
            {product.specs.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <div className="product-actions">
            {inquiryUrl ? (
              <a className="button" href={inquiryUrl}>Ask for price</a>
            ) : (
              <Link className="button" href="/consultation">Consultation options</Link>
            )}
            <Link className="button button-secondary" href={`/pc-builder?part=${product.slug}`}>Use in PC Builder</Link>
            <a className="text-link" href={product.manufacturerUrl}>Manufacturer specs</a>
          </div>
          <p className="product-sample">Sample listing. Availability is confirmed when you inquire.</p>
        </div>
      </header>

      <div className="product-spec-layout">
        <section className="product-panel" aria-labelledby="specifications">
          <h2 id="specifications">Technical specifications</h2>
          <dl className="catalog-specs product-specs">
            {[...product.specs, ...product.technicalSpecs].map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </section>
        <section className="product-panel product-fit" aria-labelledby="compatibility">
          <h2 id="compatibility">Compatibility notes</h2>
          <ul>{product.compatibilityNotes.map((note) => <li key={note}>{note}</li>)}</ul>
        </section>
      </div>

      {related.length > 0 && (
        <section className="product-related" aria-labelledby="related-parts">
          <h2 id="related-parts">Related parts to compare</h2>
          <ul>
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={`/products/${item.slug}`}>
                  <span className="catalog-category">{categories[item.category].name}</span>
                  <strong>{item.brand} {item.name}</strong>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
