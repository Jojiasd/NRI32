import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center max-w-md mx-auto px-6">
        <div className="text-9xl font-heading font-bold text-primary-500 mb-4">404</div>
        <h1 className="text-3xl font-heading font-bold text-gray-900 mb-4">
          Page Not Found
        </h1>
        <p className="text-gray-600 mb-8 leading-relaxed">
          The page you are looking for does not exist or has been moved.
          Let us get you back on track.
        </p>
        <Link
          href="/"
          className="btn-primary inline-flex items-center gap-2 px-8 py-3"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}