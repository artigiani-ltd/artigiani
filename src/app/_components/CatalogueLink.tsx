import type { ReactNode } from "react";

type CatalogueLinkProps = {
  it: boolean;
  page?: number;
  download?: boolean;
  label: string;
  className: string;
  children: ReactNode;
};

export function CatalogueLink({
  it,
  page,
  download = false,
  label,
  className,
  children,
}: CatalogueLinkProps) {
  const catalogue = "/artissimo-compositions.pdf";
  return (
    <a
      href={page === undefined ? catalogue : `${catalogue}#page=${page}`}
      download={download}
      target={download ? undefined : "_blank"}
      rel={download ? undefined : "noopener noreferrer"}
      aria-label={
        download
          ? `${label} (PDF)`
          : `${label} (PDF, ${it ? "si apre in una nuova scheda" : "opens in a new tab"})`
      }
      className={className}
    >
      {children}
    </a>
  );
}
