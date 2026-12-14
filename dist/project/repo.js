export class Repo {
    items = new Map();
    add(item) {
        if (this.items.has(item.id)) {
            return { ok: false, error: `ID "${item.id}" already exists.` };
        }
        this.items.set(item.id, item);
        return { ok: true, data: item };
    }
    get(id) {
        const found = this.items.get(id);
        if (!found) {
            return { ok: false, error: `ID "${id}" not found.` };
        }
        return { ok: true, data: found };
    }
    update(id, patch) {
        const existing = this.items.get(id);
        if (!existing) {
            return { ok: false, error: `Cannot update: "${id}" not found.` };
        }
        const updated = { ...existing, ...patch };
        this.items.set(id, updated);
        return { ok: true, data: updated };
    }
    all() {
        return Array.from(this.items.values());
    }
}
//# sourceMappingURL=repo.js.map