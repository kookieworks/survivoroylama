import Link from "next/link";
import { site } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-slate-950">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-12 md:grid-cols-[2fr_1fr_1fr]">
        <div className="space-y-3">
          <p className="font-display text-xl text-white">{site.name}</p>
          <p className="text-sm text-white/70">{site.description}</p>
          <p className="text-xs text-white/50">
            Fan odakli analiz ve haber platformu. Resmi oylama degildir.
          </p>
        </div>
        <div className="space-y-3 text-sm text-white/70">
          <p className="text-white">Bolumler</p>
          <div className="flex flex-col gap-2">
            <Link href="/episodes" className="hover:text-white">
              Arsiv
            </Link>
            <Link href="/pulse" className="hover:text-white">
              Sosyal Nabiz
            </Link>
          </div>
        </div>
        <div className="space-y-3 text-sm text-white/70">
          <p className="text-white">Kurumsal</p>
          <div className="flex flex-col gap-2">
            <Link href="/about" className="hover:text-white">
              Hakkimizda
            </Link>
            <Link href="/news" className="hover:text-white">
              Haberler
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
