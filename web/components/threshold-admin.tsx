"use client"

import { useState } from "react"
import { Check, ChevronDown, CircleHelp, Cloud, LoaderCircle, RotateCcw, Save, ShieldCheck } from "lucide-react"
import { defaultGrades, isValidGradeBands, type GradeBand } from "@/lib/grade-data"

type Props = {
  grades: GradeBand[]
  onGradesChange: (grades: GradeBand[]) => void
}

function gradeApiEndpoint(apiUrl: string) {
  const parsed = new URL(apiUrl.trim())
  const isLocalDevelopment = ["localhost", "127.0.0.1", "[::1]"].includes(parsed.hostname)
  if (parsed.protocol !== "https:" && !(parsed.protocol === "http:" && isLocalDevelopment)) {
    throw new Error("Gunakan URL HTTPS untuk melindungi kunci pentadbir.")
  }
  return `${parsed.origin}/api/grade-thresholds`
}

export function ThresholdAdmin({ grades, onGradesChange }: Props) {
  const [apiUrl, setApiUrl] = useState(process.env.NEXT_PUBLIC_GRADE_API_URL ?? "")
  const [adminKey, setAdminKey] = useState("")
  const [apiMessage, setApiMessage] = useState("")
  const [busy, setBusy] = useState(false)

  function updateGrade(index: number, field: "minMark" | "point", value: string) {
    const next = grades.map((grade, gradeIndex) =>
      gradeIndex === index ? { ...grade, [field]: value === "" ? 0 : Number(value) } : grade,
    )
    onGradesChange(next)
  }

  async function loadFromApi() {
    if (!apiUrl.trim()) {
      setApiMessage("Masukkan URL API untuk memuat tetapan yang disimpan.")
      return
    }
    setBusy(true)
    setApiMessage("")
    try {
      const response = await fetch(gradeApiEndpoint(apiUrl), { cache: "no-store" })
      if (!response.ok) throw new Error(`API memulangkan status ${response.status}.`)
      const data = (await response.json()) as { grades?: GradeBand[] }
      const candidateGrades = data.grades
      if (!isValidGradeBands(candidateGrades)) throw new Error("Bentuk data gred daripada API tidak sah.")
      onGradesChange(candidateGrades)
      setApiMessage("Sempadan gred berjaya dimuatkan.")
    } catch (error) {
      setApiMessage(error instanceof Error ? error.message : "Tidak dapat menghubungi API.")
    } finally {
      setBusy(false)
    }
  }

  async function saveToApi() {
    if (!apiUrl.trim() || !adminKey.trim()) {
      setApiMessage("Masukkan URL API dan kunci pentadbir terlebih dahulu.")
      return
    }
    setBusy(true)
    setApiMessage("")
    try {
      const response = await fetch(gradeApiEndpoint(apiUrl), {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${adminKey}` },
        body: JSON.stringify({ grades }),
      })
      if (!response.ok) throw new Error(`Simpan gagal (status ${response.status}).`)
      setApiMessage("Tetapan gred telah disimpan ke backend.")
    } catch (error) {
      setApiMessage(error instanceof Error ? error.message : "Tidak dapat menghubungi API.")
    } finally {
      setBusy(false)
    }
  }

  const validBands = grades.length === 10 && grades.every((grade) => Number.isInteger(grade.minMark) && grade.minMark >= 0 && grade.minMark <= 100 && Number.isFinite(grade.point) && grade.point >= 0 && grade.point <= 20)
    && grades.every((grade, index) => index === grades.length - 1 || grade.minMark > grades[index + 1].minMark)

  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <div className="eyebrow flex items-center gap-2"><span className="size-1.5 rounded-full bg-primary" /> RUANG GURU · KAWALAN AKADEMIK</div>
        <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">Master ambang PNG</h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted">Tetapkan markah minimum dan mata PNG untuk skala yang digunakan di maktab anda. Simpan ke backend untuk mengemas kini kalkulator pelajar.</p>
        <div className="subtle-panel mt-1 flex items-start gap-3 p-4 text-xs leading-relaxed text-muted">
          <CircleHelp className="mt-0.5 shrink-0 text-primary" size={17} />
          <p>Semakan sumber MARA mengesahkan fokus STEM serta program MRSM, tetapi tidak menemui satu skala ambang PNG kebangsaan yang diterbitkan. Nilai awal di bawah ialah contoh sahaja; sahkan dengan UPPM/pentadbir akademik maktab sebelum diterbitkan.</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(300px,0.75fr)]">
        <div className="panel overflow-hidden">
          <div className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-6">
            <div>
              <h2 className="font-medium">Skala gred maktab</h2>
              <p className="mt-1 text-xs text-muted">Mata lebih rendah menghasilkan PNG yang lebih baik.</p>
            </div>
            <button type="button" onClick={() => onGradesChange(defaultGrades.map((grade) => ({ ...grade })))} className="icon-button" aria-label="Pulihkan nilai cadangan" title="Pulihkan nilai cadangan"><RotateCcw size={16} /></button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[440px] text-left text-sm">
              <thead className="text-xs uppercase tracking-[0.13em] text-muted">
                <tr><th className="px-5 py-3 font-medium sm:px-6">Gred</th><th className="px-4 py-3 font-medium">Markah minimum (%)</th><th className="px-4 py-3 font-medium">Mata PNG</th><th className="px-4 py-3 font-medium">Julat</th></tr>
              </thead>
              <tbody>
                {grades.map((grade, index) => {
                  const upper = index === 0 ? 100 : grades[index - 1].minMark - 1
                  return (
                    <tr key={grade.grade} className="border-t border-line/80">
                      <td className="px-5 py-2.5 font-semibold text-primary sm:px-6">{grade.grade}</td>
                      <td className="px-4 py-2"><label className="sr-only" htmlFor={`min-${grade.grade}`}>Markah minimum gred {grade.grade}</label><input id={`min-${grade.grade}`} aria-label={`Markah minimum gred ${grade.grade}`} type="number" min={0} max={100} value={grade.minMark} onChange={(event) => updateGrade(index, "minMark", event.target.value)} className="table-input" /></td>
                      <td className="px-4 py-2"><label className="sr-only" htmlFor={`point-${grade.grade}`}>Mata PNG gred {grade.grade}</label><input id={`point-${grade.grade}`} aria-label={`Mata PNG gred ${grade.grade}`} type="number" min={0} max={20} value={grade.point} onChange={(event) => updateGrade(index, "point", event.target.value)} className="table-input" /></td>
                      <td className="px-4 py-2 text-xs tabular-nums text-muted">{grade.minMark}–{upper}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          {!validBands && <p className="border-t border-line px-5 py-3 text-xs text-primary">Semak markah: nilai perlu antara 0–100 dan tersusun menurun tanpa pertindihan.</p>}
        </div>

        <div className="flex flex-col gap-5">
          <div className="panel flex flex-col gap-4 p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <div className="icon-surface"><Cloud size={17} /></div>
              <div><h2 className="font-medium">Sambungan backend</h2><p className="text-xs text-muted">Simpan ambang untuk semua pelajar</p></div>
            </div>
            <label className="flex flex-col gap-2 text-sm" htmlFor="api-url">URL asas API
              <input id="api-url" type="url" autoComplete="url" placeholder="link backend" value={apiUrl} onChange={(event) => setApiUrl(event.target.value)} className="text-input" />
            </label>
            <label className="flex flex-col gap-2 text-sm" htmlFor="admin-key">Kunci pentadbir
              <input id="admin-key" type="password" autoComplete="current-password" placeholder="Kunci daripada pemboleh ubah ADMIN_API_KEY" value={adminKey} onChange={(event) => setAdminKey(event.target.value)} className="text-input" />
            </label>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={loadFromApi} disabled={busy || !apiUrl.trim()} className="button-secondary">{busy ? <LoaderCircle className="animate-spin" size={15} /> : <ChevronDown size={15} />} Muatkan</button>
              <button type="button" onClick={saveToApi} disabled={busy || !validBands || !apiUrl.trim() || !adminKey.trim()} className="button-primary"><Save size={15} /> Simpan tetapan</button>
              <button type="button" onClick={() => window.open("https://contact-mozzabot.vercel.app", "_blank")}>Contact</button>

            </div>
            {apiMessage && <p role="status" className="text-xs leading-relaxed text-primary">{apiMessage}</p>}
            <p className="border-t border-line pt-4 text-xs leading-relaxed text-muted">Kunci digunakan dalam memori sahaja dan dihantar melalui HTTPS pada permintaan simpan. Jangan masukkan kunci produksi pada peranti awam.</p>
          </div>

          <div className="subtle-panel flex flex-col gap-3 p-4">
            <h2 className="text-xs font-medium text-foreground">Rujukan MRSM</h2>
            <a className="source-link" href="https://www.mara.gov.my/bm/pendidikan/mrsm/program-sistem-pendidikan-mrsm/" target="_blank" rel="noreferrer">MARA · Program & sistem pendidikan MRSM <span aria-hidden="true">↗</span></a>
            <a className="source-link" href="https://mrsm.mara.gov.my/mymrsm/" target="_blank" rel="noreferrer">Portal rasmi MyMRSM <span aria-hidden="true">↗</span></a>
            <p className="text-[11px] leading-relaxed text-muted">Sumber rasmi menerangkan program dan kemasukan, bukan ambang PNG umum. Gunakan dasar serta panduan penilaian semasa maktab anda.</p>
          </div>
          <div className="flex items-center gap-2 px-1 text-xs text-muted"><ShieldCheck size={14} className="text-primary" /> Akses tulis dilindungi kunci pentadbir di server.</div>
          {apiMessage.startsWith("Tetapan gred telah disimpan") && <div className="sr-only" role="status"><Check /> Tetapan tersimpan</div>}
        </div>
      </div>
    </section>
  )
}
