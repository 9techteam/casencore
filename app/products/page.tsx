import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { productInquiryLink } from '../contact';
import { categories, products } from './catalog';
import './catalog.css';

export const metadata: Metadata = {
  title: 'PC Components Catalog | CaseNCore',
  description: 'Explore PC components by category, brand, model, and specifications for your next build or upgrade.',
  alternates: { canonical: '/products' },
};

const brands = [...new Set(products.map(({ brand }) => brand))].sort();

type Query = Record<string, string | string[] | undefined>;

function queryValue(value: Query[string]) {
  return typeof value === 'string' ? value.trim() : '';
}

export default async function ProductsPage({ searchParams }: { searchParams: Promise<Query> }) {
  const params = await searchParams;
  const query = queryValue(params.q).slice(0, 100);
  const category = queryValue(params.category);
  const selectedCategory = Object.hasOwn(categories, category) ? category : '';
  const brand = queryValue(params.brand);
  const selectedBrand = brands.includes(brand) ? brand : '';
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = products.filter((product) => {
    if (selectedCategory && product.category !== selectedCategory) return false;
    if (selectedBrand && product.brand !== selectedBrand) return false;

    const searchable = [product.name, product.brand, categories[product.category].name, ...product.specs.flat()].join(' ').toLowerCase();
    return terms.every((term) => searchable.includes(term));
  });

  return (
    <main className="shell catalog-page" id="main">
      <nav className="catalog-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Products</span>
      </nav>
      <header className="catalog-heading">
        <h1>PC components</h1>
        <p>Find parts for a new PC or narrow down your next upgrade by brand, category, and key specs.</p>
      </header>
      <p className="catalog-sample"><strong>Sample catalog.</strong> Models and category illustrations are for reference. Check availability with CaseNCore.</p>
      <form className="catalog-filters" action="/products" method="get" key={JSON.stringify([query, selectedCategory, selectedBrand])}>
        <label>
          Search
          <input type="search" name="q" defaultValue={query} maxLength={100} placeholder="Model, brand, or spec" />
        </label>
        <label>
          Category
          <select name="category" defaultValue={selectedCategory}>
            <option value="">All categories</option>
            {Object.entries(categories).map(([value, { name }]) => <option key={value} value={value}>{name}</option>)}
          </select>
        </label>
        <label>
          Brand
          <select name="brand" defaultValue={selectedBrand}>
            <option value="">All brands</option>
            {brands.map((name) => <option key={name} value={name}>{name}</option>)}
          </select>
        </label>
        <button className="button" type="submit">Apply filters</button>
      </form>
      <section className="catalog-results" aria-labelledby="catalog-results-title">
        <div className="catalog-results-heading">
          <h2 id="catalog-results-title">{results.length} {results.length === 1 ? 'product' : 'products'}</h2>
          {(query || selectedCategory || selectedBrand) && <Link className="text-link" href="/products">Clear filters</Link>}
        </div>
        {results.length > 0 ? (
          <ul className="component-grid">
            {results.map((product) => {
              const category = categories[product.category];
              const inquiryUrl = productInquiryLink(`${product.brand} ${product.name}`);
              return (
                <li className="component-card catalog-card" key={product.slug}>
                  <div className="component-image">
                    <Image src={category.image} alt="" fill sizes="(min-width: 1360px) 420px, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 95vw" />
                  </div>
                  <div className="catalog-card-copy">
                    <p className="catalog-category">{category.name}</p>
                    <h3><Link href={`/products/${product.slug}`}>{product.brand} {product.name}</Link></h3>
                    <dl className="catalog-specs">
                      {product.specs.map(([label, value]) => (
                        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                      ))}
                    </dl>
                    <div className="catalog-card-actions">
                      <Link className="text-link" href={`/products/${product.slug}`} aria-label={`View details for ${product.brand} ${product.name}`}>View details</Link>
                      {inquiryUrl && <a className="button" href={inquiryUrl} aria-label={`Ask for the price of ${product.brand} ${product.name}`}>Ask for price</a>}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="catalog-empty">
            <p>No components match these filters. Try a different model, brand, or category.</p>
            <Link className="text-link" href="/products">View all components</Link>
          </div>
        )}
      </section>
    </main>
  );
}
