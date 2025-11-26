"use client"

import type React from "react"

import { useMemo, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { SemesterResultRequest, SemesterResultResponse, SubjectInput } from "@/types"
import { API_BASE } from "@/lib/api"

type SubjectRow = SubjectInput & { id: string }

const defaultSubjects: SubjectRow[] = [
  { id: "DS", code: "CSE2001", name: "Data Structures", mse: 0, ese: 0 },
  { id: "DBMS", code: "CSE3002", name: "Database Systems", mse: 0, ese: 0 },
  { id: "OS", code: "CSE3003", name: "Operating Systems", mse: 0, ese: 0 },
  { id: "ALGO", code: "CSE2005", name: "Algorithms", mse: 0, ese: 0 },
]

export default function ResultForm() {
  const [loading, setLoading] = useState(false)
  const [studentName, setStudentName] = useState("")
  const [regNo, setRegNo] = useState("")
  const [branch, setBranch] = useState("CSE")
  const [semester, setSemester] = useState(5)
  const [subjects, setSubjects] = useState<SubjectRow[]>(defaultSubjects)
  const [result, setResult] = useState<SemesterResultResponse | null>(null)
  const [error, setError] = useState<string | null>(null)

  const previewTotals = useMemo(() => {
    return subjects.map((s) => {
      const clampedMSE = clamp0to100(s.mse)
      const clampedESE = clamp0to100(s.ese)
      const total = +(0.3 * clampedMSE + 0.7 * clampedESE).toFixed(1)
      return { id: s.id, total }
    })
  }, [subjects])

  function clamp0to100(v: number) {
    if (Number.isNaN(v)) return 0
    return Math.max(0, Math.min(100, v))
  }

  function updateSubject(idx: number, field: "code" | "name" | "mse" | "ese", value: string) {
    setSubjects((prev) => {
      const next = [...prev]
      const item = { ...next[idx] }
      if (field === "mse" || field === "ese") {
        const n = Number(value)
        item[field] = Number.isNaN(n) ? 0 : n
      } else {
        ;(item as any)[field] = value
      }
      next[idx] = item
      return next
    })
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    setResult(null)
    try {
      const payload: SemesterResultRequest = {
        student: { name: studentName.trim(), regNo: regNo.trim(), branch: branch.trim(), semester },
        subjects: subjects.map((s) => ({
          code: s.code.trim(),
          name: s.name.trim(),
          mse: clamp0to100(s.mse),
          ese: clamp0to100(s.ese),
        })),
      }

      const res = await fetch(`${API_BASE}/api/semester-results`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        const msg = await res.text()
        throw new Error(msg || "Failed to submit results")
      }
      const data: SemesterResultResponse = await res.json()
      setResult(data)
    } catch (err: any) {
      setError(err?.message || "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="p-5">
      <h2 className="text-xl font-medium">Enter Marks</h2>
      <form onSubmit={handleSubmit} className="mt-4 grid gap-4">
        <div className="grid gap-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="name">Student Name</Label>
              <Input id="name" value={studentName} onChange={(e) => setStudentName(e.target.value)} required />
            </div>
            <div>
              <Label htmlFor="regNo">Registration No.</Label>
              <Input id="regNo" value={regNo} onChange={(e) => setRegNo(e.target.value)} required />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="branch">Branch</Label>
              <Input id="branch" value={branch} onChange={(e) => setBranch(e.target.value)} />
            </div>
            <div>
              <Label htmlFor="semester">Semester</Label>
              <Input
                id="semester"
                type="number"
                min={1}
                max={10}
                value={semester}
                onChange={(e) => setSemester(Number(e.target.value))}
              />
            </div>
          </div>
        </div>

        <div className="rounded-md border">
          <div className="grid grid-cols-12 px-3 py-2 text-sm text-muted-foreground">
            <div className="col-span-4">Subject</div>
            <div className="col-span-2 text-center">Code</div>
            <div className="col-span-2 text-center">MSE (30%)</div>
            <div className="col-span-2 text-center">ESE (70%)</div>
            <div className="col-span-2 text-right">Weighted</div>
          </div>
          <div className="divide-y">
            {subjects.map((s, idx) => {
              const total = previewTotals.find((t) => t.id === s.id)?.total ?? 0
              return (
                <div key={s.id} className="grid grid-cols-12 items-center gap-2 px-3 py-2">
                  <Input
                    aria-label="Subject name"
                    className="col-span-4"
                    value={s.name}
                    onChange={(e) => updateSubject(idx, "name", e.target.value)}
                  />
                  <Input
                    aria-label="Subject code"
                    className="col-span-2"
                    value={s.code}
                    onChange={(e) => updateSubject(idx, "code", e.target.value)}
                  />
                  <Input
                    aria-label="MSE marks"
                    className="col-span-2 text-right"
                    type="number"
                    min={0}
                    max={100}
                    value={s.mse}
                    onChange={(e) => updateSubject(idx, "mse", e.target.value)}
                  />
                  <Input
                    aria-label="ESE marks"
                    className="col-span-2 text-right"
                    type="number"
                    min={0}
                    max={100}
                    value={s.ese}
                    onChange={(e) => updateSubject(idx, "ese", e.target.value)}
                  />
                  <div className="col-span-2 text-right font-medium">{total.toFixed(1)}</div>
                </div>
              )
            })}
          </div>
        </div>

        {error && (
          <div className="rounded-md border border-destructive text-destructive px-3 py-2 text-sm">{error}</div>
        )}

        <Button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Compute & Save Result"}
        </Button>

        {result && (
          <div className="rounded-md border p-4">
            <h3 className="font-medium">Saved Result</h3>
            <div className="mt-2 text-sm">
              <div>
                <span className="text-muted-foreground">Student:</span> {result.student.name} ({result.student.regNo})
              </div>
              <div className="text-muted-foreground">
                Weighted total per subject is computed as {'"0.3 × MSE + 0.7 × ESE"'}.
              </div>
            </div>
            <div className="mt-3 grid gap-2">
              {result.subjects.map((sub) => (
                <div key={sub.code} className="flex items-center justify-between rounded-md bg-card px-3 py-2">
                  <div className="truncate">
                    <span className="font-medium">{sub.name}</span>{" "}
                    <span className="text-muted-foreground">({sub.code})</span>
                  </div>
                  <div className="text-right text-sm">
                    <div>
                      MSE: {sub.mse} | ESE: {sub.ese}
                    </div>
                    <div className="font-medium">Weighted: {sub.total.toFixed(1)}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between border-t pt-3">
              <div className="text-muted-foreground text-sm">Overall Average</div>
              <div className="text-lg font-semibold">{result.overall.average.toFixed(2)}%</div>
            </div>
          </div>
        )}
      </form>
    </Card>
  )
}
