"use client";

import { useState } from "react";
import {
  ProductDetailDialog,
  type ProductSelection,
} from "./ProductDetailDialog";

export function ProductDetailButton(product: ProductSelection) {
  const [open, setOpen] = useState(false);
  const { it, family, piece } = product;
  return (
    <>
      <button
        type="button"
        aria-label={
          it
            ? `Vedi i dettagli di ${family.name} ${piece.number}`
            : `View details for ${family.name} ${piece.number}`
        }
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className="inline-flex min-h-11 cursor-pointer items-center text-left text-xs tracking-widest text-[#705427] uppercase underline underline-offset-4 after:absolute after:inset-0 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        {it ? "Vedi i dettagli" : "View details"}
      </button>
      {open && (
        <ProductDetailDialog product={product} onClose={() => setOpen(false)} />
      )}
    </>
  );
}
