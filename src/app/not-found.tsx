import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <p className="text-xs uppercase tracking-[0.2em] text-white/50">
        404
      </p>
      <h1 className="font-display text-3xl text-white">
        Sayfa bulunamadi
      </h1>
      <p className="text-sm text-white/70">
        Aradigin sayfa kaldirilmis veya tasinmis olabilir.
      </p>
      <Link
        href="/"
        className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white"
      >
        Ana sayfaya don
      </Link>
    </div>
  );
}
