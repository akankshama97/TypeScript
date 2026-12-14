import type { RepoResult } from "./types.js";
export declare class Repo<T extends {
    id: string;
}> {
    private readonly items;
    add(item: T): RepoResult<T>;
    get(id: string): RepoResult<T>;
    update(id: string, patch: Partial<Omit<T, "id">>): RepoResult<T>;
    all(): readonly T[];
}
//# sourceMappingURL=repo.d.ts.map