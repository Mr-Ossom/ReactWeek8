import { useParams } from "react-router-dom";
import { productsData } from "../Data/Products";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const product = productsData.find(p => p.id == id);

  const { addToCart } = useContext(CartContext);

  return (
    <div className="p-6">
      <img src={product.image} className="w-84 mb-4" />
      <h1 className="text-2xl font-bold">{product.name}</h1>
      <p>{product.description}</p>
      <p className="text-xl mt-2">${product.price}</p>

      <button onClick={() => addToCart(product)} className="mt-4 bg-black text-white px-6 py-2 rounded">
        Add to Cart
      </button>
    </div>
  );
}
