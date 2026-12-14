import type { RepoResult } from "./types.js";

export class Repo<T extends { id: string }> {
  private readonly items = new Map<string, T>();

  add(item: T): RepoResult<T> {
    if (this.items.has(item.id)) {
      return { ok: false, error: `ID "${item.id}" already exists.` };
    }
    this.items.set(item.id, item);
    return { ok: true, data: item };
  }

  get(id: string): RepoResult<T> {
    const found = this.items.get(id);
    if (!found) {
      return { ok: false, error: `ID "${id}" not found.` };
    }
    return { ok: true, data: found };
  }

  update(id: string, patch: Partial<Omit<T, "id">>): RepoResult<T> {
    const existing = this.items.get(id);
    if (!existing) {
      return { ok: false, error: `Cannot update: "${id}" not found.` };
    }
    const updated: T = { ...existing, ...patch };
    this.items.set(id, updated);
    return { ok: true, data: updated };
  }

  all(): readonly T[] {
    return Array.from(this.items.values());
  }
}
