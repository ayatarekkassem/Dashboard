"use client";
// import products from '../../data/products';
import Link from 'next/link';
import products from '../data/ShopData';

export default function Productsitems() {
  return (
    <div>
      <h1>Products</h1>
      <ul>
        {products.map(p => (
          <li key={p.id}>
            <Link href={`/products/${p.id}`}>
              <div>
                <img src={p.image} width={100} />
                <h2>{p.name}</h2>
                <p>${p.price}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
