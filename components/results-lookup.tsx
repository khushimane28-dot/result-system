"use client"

import useSWR from "swr"
import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { API_BASE, fetcher } from "@/lib/api"
import type { SemesterResultResponse } from "@/types"

export default function ResultsLookup() {
  const [regNo, setRegNo] = useState("")
  const [queryRegNo, setQueryRegNo] = useState<string | null>(null)
  const { data, error, isLoading, mutate } = useSWR<SemesterResultResponse>(
    queryRegNo ? `${API_BASE}/api/semester-results/${encodeURIComponent(queryRegNo)}` : null,
    fetcher,
  )

  return (
    <Card className="p-5">
      <h2 className="text-xl font-medium">Lookup Saved Result</h2>
      <div className="mt-4 grid gap-3">
        <div className="flex items-center gap-2">
          <Input
            placeholder="Enter Registration No."
            value={regNo}
            onChange={(e) => setRegNo(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") setQueryRegNo(regNo.trim())
            }}
          />
          <Button onClick={() => setQueryRegNo(regNo.trim())}>Search</Button>
        </div>

        {isLoading && <div className="text-sm text-muted-foreground">Loading...</div>}
        {error && <div className="text-sm text-destructive">No result found.</div>}

        {data && (
          <div className="rounded-md border">
            <div className="px-3 py-2">
              <div className="text-sm text-muted-foreground">Student</div>
              <div className="font-medium">
                {data.student.name} — {data.student.regNo} ({data.student.branch})
              </div>
            </div>
            <div className="divide-y">
              {data.subjects.map((s) => (
                <div key={s.code} className="grid grid-cols-12 items-center gap-2 px-3 py-2">
                  <div className="col-span-4">
                    <div className="truncate font-medium">{s.name}</div>
                    <div className="text-xs text-muted-foreground">{s.code}</div>
                  </div>
                  <div className="col-span-3 text-right">MSE: {s.mse}</div>
                  <div className="col-span-3 text-right">ESE: {s.ese}</div>
                  <div className="col-span-2 text-right font-semibold">{s.total.toFixed(1)}</div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between px-3 py-2 border-t">
              <div className="text-sm text-muted-foreground">Overall Average</div>
              <div className="text-lg font-semibold">{data.overall.average.toFixed(2)}%</div>
            </div>
          </div>
        )}
      </div>
    </Card>
  )
}
