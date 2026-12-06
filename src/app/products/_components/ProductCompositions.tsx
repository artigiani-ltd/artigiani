"use client";

import { useState } from "react";
import { ArtworkImage } from "../../_components/ArtworkImage";
import { compositionFamilies } from "../../constants/compositions";
import {
  ProductDetailDialog,
  type ProductSelection,
} from "./ProductDetailDialog";

export function ProductCompositions() {
  const [selectedProduct, setSelectedProduct] =
    useState<ProductSelection | null>(null);

  return (
    <section
      id="compositions"
      aria-labelledby="compositions-title"
      className="scroll-mt-(--navbar-height) px-6 pt-12 pb-12 md:px-[5%] md:pt-16 md:pb-16"
    >
      <div
        data-reveal
        className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-b border-background/20 pb-6 md:mb-10"
      >
        <h2
          id="compositions-title"
          className="collection-heading text-section-title leading-none"
        >
          Selected compositions
        </h2>
        <a
          href="/artissimo-compositions.pdf"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View the composition catalogue (PDF, opens in a new tab)"
          className="inline-flex min-h-11 items-center gap-4 text-xs tracking-[0.08em] text-[#7c5f2d] uppercase underline underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Catalogue (PDF) <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="grid gap-12 md:gap-16">
        {compositionFamilies.map((family) => (
          <section
            key={family.slug}
            id={family.slug}
            aria-labelledby={`${family.slug}-title`}
            className="scroll-mt-[calc(var(--navbar-height)+1.5rem)] focus-visible:outline-2 focus-visible:outline-offset-4"
            tabIndex={-1}
          >
            <h3
              id={`${family.slug}-title`}
              className="collection-heading mb-5 text-[clamp(2rem,4vw,3.5rem)] leading-none"
            >
              {family.name}
            </h3>
            <div className="grid gap-x-4 gap-y-7 min-[480px]:grid-cols-3 md:gap-x-6">
              {family.pieces.map((piece) => {
                const title = `${family.name} ${piece.number}`;

                return (
                  <article
                    key={piece.number}
                    className="group relative flex min-w-0 flex-col"
                  >
                    <ArtworkImage
                      src={piece.image}
                      alt={title}
                      className="aspect-[489/413] bg-white!"
                      fit="contain"
                      zoomOnHover={false}
                      sizes="(min-width: 768px) calc(30vw - 16px), (min-width: 480px) calc(33.33vw - 27px), calc(100vw - 48px)"
                    />
                    <div
                      data-reveal
                      className="mt-4 flex-1 border-b border-background/20 pb-5"
                    >
                      <div className="flex min-h-11 items-start justify-between gap-5">
                        <h4 className="collection-heading text-xl leading-tight tracking-normal underline-offset-4 group-hover:underline md:text-2xl">
                          {title}
                        </h4>
                        <span aria-hidden="true" className="pt-1 text-xl">
                          +
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-background/70">
                        {piece.millimeters} mm / {piece.inches} in
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label={`View ${title} details`}
                      aria-haspopup="dialog"
                      onClick={() => setSelectedProduct({ family, piece })}
                      className="absolute inset-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7c5f2d]"
                    />
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </div>
      {selectedProduct && (
        <ProductDetailDialog
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </section>
  );
}
