export type Level = "beginner" | "intermediate" | "advanced";
export type Status = "pending" | "in_progress" | "done";
export interface Topic {
    readonly id: string;
    title: string;
    level: Level;
    status: Status;
    score?: number;
}
export type NewTopic = Omit<Topic, "id" | "status">;
export type RepoResult<T> = {
    ok: true;
    data: T;
} | {
    ok: false;
    error: string;
};
//# sourceMappingURL=types.d.ts.map