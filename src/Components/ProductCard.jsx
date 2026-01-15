import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="border border-amber-200 rounded p-4">
      <img src={product.image} className="mb-3" />
      <h2 className="font-bold place-self-center">{product.name}</h2>
      <p className="font-semibold">${product.price}</p>
      <Link to={`/product/${product.id}`} className="block mt-3 bg-blue-700 text-white text-center py-2 rounded">
        View Details
      </Link>
    </div>
  );
}
