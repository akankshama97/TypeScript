interface Lesson {
  id: number;
  title: string;
  done: boolean;
}

type Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };

const ok = <T>(value: T): Result<T, never> => ({ ok: true, value });
const err = <E>(error: E): Result<never, E> => ({ ok: false, error });

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchLesson(id: number): Promise<Lesson> {
  await wait(10);
  if (id <= 0) {
    throw new Error(`Invalid lesson id: ${id}`);
  }
  return { id, title: `Lesson ${id}`, done: true };
}

async function safeFetchLesson(id: number): Promise<Result<Lesson>> {
  try {
    return ok(await fetchLesson(id));
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "Unknown error";
    return err(msg);
  }
}

async function main(): Promise<void> {
  const r1 = await safeFetchLesson(5);
  const r2 = await safeFetchLesson(-1);

  if (r1.ok) console.log("Fetched:", r1.value.title);
  if (!r2.ok) console.log("Handled error:", r2.error);

  const [lesson, total] = await Promise.all([fetchLesson(1), Promise.resolve(15)]);
  console.log(`${lesson.title} of ${total}`);

  const results = await Promise.allSettled([fetchLesson(2), fetchLesson(0)]);
  results.forEach((item, idx) => {
    if (item.status === "fulfilled") {
      console.log(`Item ${idx}:`, item.value.title);
    } else {
      const msg = item.reason instanceof Error ? item.reason.message : String(item.reason);
      console.log(`Item ${idx} failed:`, msg);
    }
  });
}

void main();
