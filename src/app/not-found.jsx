import Link from "next/link";
import { SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center px-5 text-center">
      <div className="mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-white">
        <SearchX size={58} strokeWidth={1.5} className="text-button" />
      </div>

      <h1 className="mb-3 text-3xl font-bold text-gray-800">Page Not Found</h1>

      <p className="mb-8 max-w-md text-sm leading-7 text-gray-500">
        Sorry, the page you're looking for doesn't exist or may have been moved.
      </p>

      <Link
        href="/"
        className="rounded-lg bg-button px-7 py-3 text-sm font-medium text-white transition"
      >
        Back to Home
      </Link>
    </div>
  );
}
