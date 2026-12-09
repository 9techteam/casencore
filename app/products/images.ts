import { categories, type Product } from './catalog';

const photographedModels = new Set([
  'amd-ryzen-5-5600',
  'amd-ryzen-5-7600',
  'corsair-rm750e-2025',
  'corsair-4000d-airflow-black',
  'corsair-vengeance-cmk32gx5m2b5600c36',
  'corsair-vengeance-cmk32gx5m2b6000z30',
  'corsair-vengeance-lpx-cmk32gx4m2e3200c16',
  'fractal-design-pop-air-black-solid',
  'msi-b550m-pro-vdh-wifi',
  'msi-pro-b650m-a-wifi',
  'msi-rtx-4060-ventus-2x-black-8g-oc',
  'nzxt-h5-flow-rgb-2024-black',
  'phanteks-xt-pro-ultra-black',
  'samsung-990-pro-1tb',
]);

export function productImage(product: Product) {
  return photographedModels.has(product.slug) ? `/products/cutouts/${product.slug}.png` : categories[product.category].image;
}
