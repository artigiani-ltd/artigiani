"use client";

import { useState } from "react";
import {
  ProductDetailDialog,
  type ProductSelection,
} from "./ProductDetailDialog";

export function ProductDetailButton(product: ProductSelection) {
  const [open, setOpen] = useState(false);
  const { family, piece } = product;
  return (
    <>
      <button
        type="button"
        aria-label={`View ${family.name} ${piece.number} details`}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className="absolute inset-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7c5f2d]"
      />
      {open && (
        <ProductDetailDialog product={product} onClose={() => setOpen(false)} />
      )}
    </>
  );
}
