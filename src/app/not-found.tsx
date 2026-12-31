import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/nepali-404.png"
        alt="404 Not Found"
        className="h-56 w-auto object-contain"
      />
      <h1 className="mt-6 text-2xl font-bold text-[#2b2b2b]">
        Page Not Found
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-[#c40016] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#8a000e]"
      >
        Go Home
      </Link>
    </div>
  );
}
