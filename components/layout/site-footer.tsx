import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t bg-muted/30 py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} examOra. Scores are exam-style estimates — not official.</p>
        <div className="flex flex-wrap gap-4">
          <Link href="/privacy" className="hover:text-foreground">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-foreground">
            Terms
          </Link>
          <Link href="/api/sitemap" className="hover:text-foreground">
            Sitemap
          </Link>
        </div>
      </div>
    </footer>
  );
}
