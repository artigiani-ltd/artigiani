import type { ReactNode } from "react";

type CatalogueLinkProps = {
  page?: number;
  label: string;
  className: string;
  children: ReactNode;
};

export function CatalogueLink({
  page,
  label,
  className,
  children,
}: CatalogueLinkProps) {
  const catalogue = "/artissimo-compositions.pdf";
  return (
    <a
      href={page === undefined ? catalogue : `${catalogue}#page=${page}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (PDF, opens in a new tab)`}
      className={className}
    >
      {children}
    </a>
  );
}
