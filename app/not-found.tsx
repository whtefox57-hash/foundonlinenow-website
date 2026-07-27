import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="container-site flex min-h-[55vh] items-center justify-center py-20">
      <div className="max-w-md text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          This page wandered off
        </h1>
        <p className="mt-4 leading-relaxed text-muted">
          The page you&apos;re looking for doesn&apos;t exist — but your
          customers will always find <em>you</em> if your site is built right.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-secondary">
            Back home
          </Link>
          <Link href="/contact/" className="btn-primary">
            Get a Free Quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
