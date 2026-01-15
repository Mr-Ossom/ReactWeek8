import { useState } from "react";
import { productsData } from "../Data/Products";
import ProductCard from "../Components/ProductCard";

export default function Products() {
  const [products] = useState(productsData);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "all" || p.category === category)
  );

  return (
    <div className="p-6">
      <div className="flex gap-4 mb-6">
        <input className="border-b-2 border-blue-300 p-2 w-full" placeholder="Search products..." onChange={e => setSearch(e.target.value)} />
        <select className="border-b-2 border-blue-300 p-2" onChange={e => setCategory(e.target.value)}>
          <option value="all">All</option>
          <option value="electronics">Electronics</option>
          <option value="fashion">Fashion</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
