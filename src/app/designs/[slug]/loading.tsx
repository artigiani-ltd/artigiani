export default function DesignLoading() {
  return (
    <main
      id="main-content"
      className="min-h-screen px-(--page-gutter) pt-[calc(var(--navbar-height)+4rem)]"
    >
      <p role="status" className="text-sm text-linen">
        Loading design…
      </p>
    </main>
  );
}
