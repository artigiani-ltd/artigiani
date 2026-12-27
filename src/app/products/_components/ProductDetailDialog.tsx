import { CatalogueLink } from "../../_components/CatalogueLink";
import { LoadingImage } from "@/components/images/LoadingImage";
import { useEffect, useRef, useState, type TransitionEvent } from "react";
import type { compositionFamilies } from "../../constants/compositions";
import { drawingFolders } from "../../pages-image-path.mjs";
import type { CatalogueComposition } from "../constants/catalogue-compositions";

type CompositionFamily = (typeof compositionFamilies)[number];

export type ProductSelection = {
  it: boolean;
  family: Pick<
    CompositionFamily,
    "slug" | "name" | "inspiration" | "cataloguePage"
  >;
  piece: CatalogueComposition;
};

type ProductDetailDialogProps = {
  product: ProductSelection;
  onClose: () => void;
};

export function ProductDetailDialog({
  product,
  onClose,
}: ProductDetailDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);
  const [transitionState, setTransitionState] = useState<
    "opening" | "open" | "closing"
  >("opening");
  const { it, family, piece } = product;
  const title = `${family.name} ${piece.number}`;
  const assetFolder = drawingFolders[family.slug];
  const drawingName = `${assetFolder.replaceAll(" ", "_")}_${piece.number}.png`;
  const drawingSrc = `/images/Artissimo_asset_library/${encodeURIComponent(assetFolder)}/${drawingName}`;
  const emailSubject = encodeURIComponent(
    it
      ? `Richiesta di informazioni su Artissimo 100 — ${title}`
      : `Artissimo 100 — ${title} inquiry`,
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    const animationFrame = window.requestAnimationFrame(() => {
      setTransitionState((current) =>
        current === "opening" ? "open" : current,
      );
    });

    return () => {
      window.cancelAnimationFrame(animationFrame);
      if (closeTimeoutRef.current !== null) {
        window.clearTimeout(closeTimeoutRef.current);
      }
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  function finishClose() {
    dialogRef.current?.close();
  }

  function requestClose() {
    if (closeTimeoutRef.current !== null) return;

    setTransitionState("closing");
    closeTimeoutRef.current = window.setTimeout(() => {
      closeTimeoutRef.current = null;
      finishClose();
    }, 500);
  }

  function handleTransitionEnd(event: TransitionEvent<HTMLDialogElement>) {
    if (
      event.target !== event.currentTarget ||
      event.propertyName !== "transform" ||
      event.currentTarget.dataset.state !== "closing"
    ) {
      return;
    }

    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    finishClose();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="product-detail-title"
      aria-describedby="product-detail-description"
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        event.preventDefault();
        requestClose();
      }}
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < bounds.left ||
          event.clientX > bounds.right ||
          event.clientY < bounds.top ||
          event.clientY > bounds.bottom
        ) {
          requestClose();
        }
      }}
      onTransitionEnd={handleTransitionEnd}
      data-state={transitionState}
      className="product-detail-dialog fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-5xl overflow-y-auto border-0 bg-foreground p-0 text-background backdrop:bg-background/70 backdrop:backdrop-blur-sm"
      data-lenis-prevent
    >
      <div className="relative p-5 pt-16 md:p-10 md:pt-16 lg:p-12">
        <button
          type="button"
          aria-label={
            it ? "Chiudi i dettagli dell’opera" : "Close product details"
          }
          autoFocus
          onClick={requestClose}
          className="absolute top-2 right-2 flex size-11 cursor-pointer items-center justify-center text-2xl text-[#7c5f2d] hover:text-[#705427] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5f2d] md:top-3 md:right-3"
        >
          <span aria-hidden="true">×</span>
        </button>
        <div className="grid items-center gap-8 md:grid-cols-[1.1fr_1fr] md:gap-10 lg:gap-14">
          <div className="relative aspect-[489/413]">
            <LoadingImage
              src={drawingSrc}
              alt={it ? `Composizione ${title}` : `${title} composition`}
              fill
              sizes="(min-width: 1024px) 460px, (min-width: 768px) 45vw, 90vw"
              className="object-contain"
            />
          </div>
          <div>
            <p className="text-[0.625rem] tracking-[0.16em] text-antique-gold uppercase">
              {it
                ? "Artissimo 100 · Composizione"
                : "Artissimo 100 · Composition"}{" "}
              {piece.number}
            </p>
            <h2
              id="product-detail-title"
              className="collection-heading mt-4 text-section-title leading-none"
            >
              {it ? `Serie ${family.name}` : `${family.name} Design`}
            </h2>
            <p
              id="product-detail-description"
              className="mt-5 max-w-sm text-body text-background/75"
            >
              {family.inspiration}
              {it
                ? ". Una composizione modulare della collezione Artissimo 100, pensata per integrarsi nell’architettura."
                : ". A modular composition from the Artissimo 100 collection, designed to become part of your architecture."}
            </p>
            <dl className="mt-7 grid grid-cols-[auto_1fr] gap-x-6 gap-y-4 border-t border-background/20 pt-6 text-xs leading-relaxed">
              <dt className="text-[0.625rem] tracking-[0.08em] uppercase">
                {it ? "Composizione" : "Composition"}
              </dt>
              <dd>{title}</dd>
              {piece.millimeters && (
                <>
                  <dt className="text-[0.625rem] tracking-[0.08em] uppercase">
                    {it ? "Dimensioni" : "Dimensions"}
                  </dt>
                  <dd>
                    {piece.millimeters} mm
                    <br />
                    {it ? piece.inches.replaceAll(".", ",") : piece.inches}{" "}
                    {it ? "pollici" : "in"}
                  </dd>
                </>
              )}
              {piece.panelMillimeters && (
                <>
                  <dt className="text-[0.625rem] tracking-[0.08em] uppercase">
                    {it ? "Dimensioni del pannello" : "Panel size"}
                  </dt>
                  <dd>{piece.panelMillimeters} mm</dd>
                </>
              )}
              <dt className="text-[0.625rem] tracking-[0.08em] uppercase">
                {it ? "Struttura" : "Construction"}
              </dt>
              <dd>
                {it ? "Configurazione modulare" : "Modular configuration"}
              </dd>
              <dt className="text-[0.625rem] tracking-[0.08em] uppercase">
                {it ? "Personalizzazione" : "Customisation"}
              </dt>
              <dd>
                {it
                  ? "Parliamo di una configurazione per il tuo spazio"
                  : "Discuss a configuration for your space"}
              </dd>
            </dl>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={`mailto:info@artigiani.design?subject=${emailSubject}`}
                className="inline-flex min-h-11 items-center justify-center border border-[#7c5f2d] px-4 text-[0.625rem] tracking-[0.08em] text-[#7c5f2d] uppercase hover:bg-[#7c5f2d] hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7c5f2d]"
              >
                {it ? "Scrivici per quest’opera" : "Email about this design"}
              </a>
              <CatalogueLink
                it={it}
                page={piece.cataloguePage ?? family.cataloguePage}
                label={
                  it
                    ? `Sfoglia il catalogo ${family.name}`
                    : `View ${family.name} catalogue`
                }
                className="inline-flex min-h-11 items-center gap-3 text-[0.625rem] tracking-[0.08em] text-[#7c5f2d] uppercase underline underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                {it ? "Catalogo" : "View"} {family.name}{" "}
                {it ? "PDF" : "catalogue"} <span aria-hidden="true">↗</span>
              </CatalogueLink>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
