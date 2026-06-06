import Link from "next/link";
import React from "react";

const ProductCard = ({ product }) => {
  return (
    <div className="group overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Product Image */}
      <Link
        href={`/mainLayout/products/${product.id}`}
        className="flex h-56 items-center justify-center bg-background p-4"
      >
        <img
          src={product.image}
          alt={product.title}
          className="max-h-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      {/* Content */}
      <div className="p-4">
        <h2 className="h-12 overflow-hidden text-sm font-semibold leading-6">
          {product.title}
        </h2>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-xl font-bold text-primary">
            ${product.price}
          </span>

          <span className="rounded-md bg-yellow-500 px-2 py-1 text-sm font-medium text-black">
            ⭐ {product.rating.rate}
          </span>
        </div>

        <p className="mt-2 text-xs text-muted-foreground capitalize">
          {product.category}
        </p>

        <button className="mt-4 w-full rounded-lg bg-primary py-2 font-medium text-primary-foreground transition-opacity hover:opacity-90">
          Add To Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
