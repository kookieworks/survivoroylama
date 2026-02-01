import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hakkimizda",
  description: "Survivor Oylama'nin amaci ve editoryal ilkeleri.",
};

export default function AboutPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-display text-3xl text-white">Hakkimizda</h1>
        <p className="text-sm text-white/70">
          Survivor Turkiye gundemini hizli, net ve guvenli sekilde takip edebilmeniz
          icin.
        </p>
      </header>
      <section className="rounded-3xl border border-white/10 bg-slate-900/60 p-6">
        <h2 className="font-display text-xl text-white">Ilkelerimiz</h2>
        <p className="mt-3 text-sm text-white/70">
          Fan odakli analiz ve haber platformuyuz. Resmi oylama sistemi degiliz.
          Haberler taslak + onay akisi ile yayinlanir. Sosyal nabiz verileri
          toplu ve anonimlestirilmis sekilde yorumlanir.
        </p>
      </section>
    </div>
  );
}
