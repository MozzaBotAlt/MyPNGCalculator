"use client"

import { useState } from "react"
import { ArrowLeft, Settings2 } from "lucide-react"
import Link from "next/link"
import { ThresholdAdmin } from "@/components/threshold-admin"
import { defaultGrades, type GradeBand } from "@/lib/grade-data"

export default function MasterPage() {
  const [grades, setGrades] = useState<GradeBand[]>(() => defaultGrades.map((grade) => ({ ...grade })))

  return (
    <main className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-line bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 sm:px-8">
          <Link href="/" className="flex items-center gap-3" aria-label="Kembali ke kalkulator PNG MRSM">
            <div className="brand-mark"><span>MR</span></div>
            <div className="leading-tight"><div className="text-sm font-semibold tracking-wide">PNG <span className="text-primary">MRSM</span></div><div className="mt-1 text-[10px] uppercase tracking-[0.17em] text-muted">Kawalan akademik</div></div>
          </Link>
          <Link href="/" className="nav-admin"><ArrowLeft size={16} /><span className="hidden sm:inline">Kembali ke kalkulator</span></Link>
        </div>
      </header>
      <div className="mx-auto max-w-[1440px] px-4 py-7 sm:px-8 sm:py-10">
        <div className="mb-6 flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-xs text-muted">
          <Settings2 className="shrink-0 text-primary" size={17} />
          <p>Halaman master untuk guru/pentadbir. Perubahan hanya dikongsi selepas disimpan ke backend dengan kunci pentadbir.</p>
        </div>
        <ThresholdAdmin grades={grades} onGradesChange={setGrades} />
        <footer className="mt-10 border-t border-line pt-4 text-[11px] leading-relaxed text-muted">
          Halaman kawalan bebas; bukan laman rasmi MARA/MRSM. Direka & dibangunkan oleh <strong className="font-medium text-foreground">MozzaBot</strong>.
        </footer>
      </div>
    </main>
  )
}
