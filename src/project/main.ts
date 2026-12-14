import type { Level, NewTopic, Topic } from "./types.js";
import { Repo } from "./repo.js";

class StudyTracker {
  private readonly repo = new Repo<Topic>();
  private nextId = 1;

  addTopic(input: NewTopic): Topic {
    const topic: Topic = {
      id: `T-${String(this.nextId++).padStart(3, "0")}`,
      title: input.title,
      level: input.level,
      status: "pending",
      ...(input.score !== undefined ? { score: input.score } : {}),
    };

    const res = this.repo.add(topic);
    if (!res.ok) throw new Error(res.error);
    return res.data;
  }

  markDone(id: string, score: number): void {
    const res = this.repo.update(id, { status: "done", score });
    if (!res.ok) {
      console.log("Error:", res.error);
      return;
    }
    console.log(`Done: "${res.data.title}" (${res.data.score ?? 0}/100)`);
  }

  countByLevel(): Record<Level, number> {
    const counts: Record<Level, number> = {
      beginner: 0,
      intermediate: 0,
      advanced: 0,
    };

    for (const t of this.repo.all()) {
      counts[t.level] += 1;
    }
    return counts;
  }

  report(): void {
    console.log("\n--- Study Tracker Report ---");
    for (const t of this.repo.all()) {
      const scoreText = t.score !== undefined ? ` | Score: ${t.score}` : "";
      console.log(`[${t.id}] (${t.level}) ${t.title} -> ${t.status}${scoreText}`);
    }
    console.log("Summary:", this.countByLevel());
  }
}

const tracker = new StudyTracker();

const t1 = tracker.addTopic({ title: "Variables & Primitives", level: "beginner" });
const t2 = tracker.addTopic({ title: "Discriminated Unions", level: "intermediate" });
const t3 = tracker.addTopic({ title: "Generics & Mapped Types", level: "advanced" });

tracker.markDone(t1.id, 95);
tracker.markDone(t2.id, 90);
tracker.markDone("T-999", 50);
console.log("Next up:", t3.title);

tracker.report();
