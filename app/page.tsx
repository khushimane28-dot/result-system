import ResultForm from "@/components/result-form"
import ResultsLookup from "@/components/results-lookup"


export default function HomePage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <header className="mb-8">
        <h1 className="text-3xl font-semibold text-balance">VIT Semester Result Preparation</h1>
        <p className="text-muted-foreground mt-2">
          Enter MSE (30%) and ESE (70%) marks for 4 subjects. The backend computes weighted totals and saves the result.
        </p>
      </header>

      <section className="grid gap-8 md:grid-cols-2">
        <ResultForm />
        <ResultsLookup />
      </section>

      <footer className="mt-10 text-sm text-muted-foreground">
        Note: Configure NEXT_PUBLIC_API_BASE_URL to your Spring Boot server URL.
      </footer>
    </main>
  )
}
