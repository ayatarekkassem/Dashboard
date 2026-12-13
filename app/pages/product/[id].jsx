// pages/product/[id].js
import { useRouter } from 'next/router';
import products from '../../data/products';
import { useCart } from '../../components/CartContext';
import { useState } from 'react';

export default function ProductDetail() {
  const router = useRouter();
  const { id } = router.query;
  const product = products.find((p) => p.id === id);
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  if (!product) return <p>Loading...</p>;

  return (
    <div>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <p>${product.price}</p>
      <input
        type="number"
        min="1"
        value={qty}
        onChange={(e) => setQty(Number(e.target.value))}
      />
      <button onClick={() => addToCart(product, qty)}>Add to Cart</button>
    </div>
  );
}
