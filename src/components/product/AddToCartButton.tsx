"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { useCart } from "@/hooks/useCart";
import type { Product } from "@/types/product";

export default function AddToCartButton({
  product,
  quantity = 1,
  variant = "primary",
  size = "md",
  label = "Add to cart",
  className,
}: {
  product: Product;
  quantity?: number;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  label?: string;
  className?: string;
}) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleClick = () => {
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      onClick={handleClick}
      disabled={product.stock === 0}
      className={className}
    >
      {product.stock === 0 ? "Out of stock" : added ? "Added ✓" : label}
    </Button>
  );
}
