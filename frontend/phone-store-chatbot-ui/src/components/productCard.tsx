import type { Product } from "../types";

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const isAvailable = product.stock_status.toLowerCase() === "available";

  return (
    <article className="bg-primary border border-slate-700 rounded-2xl p-4 w-full sm:w-64">
      <img
        src={product.image}
        alt={`${product.brand} ${product.model}`}
        className="w-full h-36 object-cover rounded-xl bg-slate-800"
      />

      <div className="mt-4">
        <p className="text-slate-400 text-sm">{product.brand}</p>
        <h3 className="text-white font-semibold text-lg">{product.model}</h3>

        <p className="text-accent font-bold mt-2">
          Rs. {product.price.toLocaleString()}
        </p>

        <div className="flex gap-2 mt-3 text-sm text-slate-300">
          <span>{product.ram}</span>
          <span>•</span>
          <span>{product.storage}</span>
        </div>

        <span
          className={`inline-block mt-3 px-3 py-1 rounded-full text-xs ${
            isAvailable
              ? "bg-success/20 text-success"
              : "bg-error/20 text-error"
          }`}
        >
          {product.stock_status}
        </span>

        <button className="w-full mt-4 bg-accent hover:bg-blue-600 transition text-white py-2 rounded-xl">
          View Details
        </button>
      </div>
    </article>
  );
};