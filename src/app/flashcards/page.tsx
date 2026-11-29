import { AppShell } from "@/components/AppShell";
import { SectionCard } from "@/components/SectionCard";
import { flashcards } from "@/data/mockData";

export default function FlashcardsPage() {
  return (
    <AppShell title="Memory & Memorization System">
      <SectionCard title="Spaced Repetition Flashcards">
        <div className="grid gap-3 md:grid-cols-2">
          {flashcards.map((card) => (
            <article key={card.id} className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm">
              <p className="text-xs uppercase text-slate-500">
                {card.topic} · {card.difficulty} · {card.status}
              </p>
              <p className="mt-2 font-medium">{card.front}</p>
              <details className="mt-2">
                <summary className="cursor-pointer font-medium text-slate-700">Show answer</summary>
                <p className="mt-1 text-slate-700">{card.back}</p>
                <p className="mt-2">Follow-up: {card.activeRecallQuestion}</p>
                {card.cloze ? <p className="mt-1">Cloze: {card.cloze}</p> : null}
              </details>
              <p className="mt-2 text-slate-600">Next review: {card.nextReviewDate}</p>
            </article>
          ))}
        </div>
      </SectionCard>
    </AppShell>
  );
}
