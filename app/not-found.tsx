import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-cream px-5 py-20">
      <div className="mx-auto max-w-md text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 font-display text-display-md font-medium text-charcoal">
          Page not found
        </h1>
        <p className="mt-4 text-charcoal/70">
          The page you’re looking for doesn’t exist or has been moved.
        </p>
        <div className="mt-8">
          <Link href="/" className="btn-primary">Back to Home</Link>
        </div>
      </div>
    </main>
  );
}
