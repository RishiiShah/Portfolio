import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell flex min-h-[100dvh] flex-col justify-center">
      <p className="label !text-accent-text">404 · No route matched</p>
      <h1 className="display mt-6 text-[clamp(4rem,16dvw,14rem)]">
        This page <span className="flourish text-accent-text">wandered off.</span>
      </h1>
      <p className="mt-8 max-w-md text-lg text-ink-2">Even problem solvers can&apos;t fix a link that never existed.</p>
      <Link
        href="/"
        className="mt-10 inline-flex h-12 w-fit items-center rounded-xl bg-ink px-6 font-medium text-bg transition-colors hover:bg-accent"
      >
        Back to the portfolio
      </Link>
    </main>
  );
}
