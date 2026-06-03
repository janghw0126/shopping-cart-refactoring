import { useState } from "react";
import type { ProductRepository } from "../repository/ProductRepository";
import { useProducts } from "../application/useProducts";

interface ApiProps {
  api: ProductRepository;
}

export default function ProductSection({ api }: ApiProps) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const { products, addProduct, deleteProduct, error } = useProducts(api);

  const handleAdd = async () => {
    await addProduct(name, price);

    setName("");
    setPrice("");
  };

  const handleDelete = async (id: number) => {
    await deleteProduct(id);
  };

  return (
    <div>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="상품명"
      />
      <input
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        placeholder="가격"
        type="number"
      />
      <button onClick={handleAdd}>추가</button>
      {error && <p>{error}</p>}
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.name} — {product.price.toLocaleString()}원
            <button onClick={() => handleDelete(product.id)}>삭제</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
