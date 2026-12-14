const toUserId = (id) => id;
const toCourseId = (id) => id;
function enroll(userId, courseId) {
    console.log(`Enrolled ${userId} in ${courseId}`);
}
function assertNonEmpty(val, name) {
    if (typeof val !== "string" || val.trim() === "") {
        throw new Error(`${name} must be a non-empty string`);
    }
}
class QueryBuilder {
    table = "";
    cols = [];
    limitVal = null;
    from(table) {
        this.table = table;
        return this;
    }
    select(...cols) {
        this.cols = cols;
        return this;
    }
    limit(n) {
        this.limitVal = n;
        return this;
    }
    build() {
        const colStr = this.cols.length > 0 ? this.cols.join(", ") : "*";
        const limStr = this.limitVal !== null ? ` LIMIT ${this.limitVal}` : "";
        return `SELECT ${colStr} FROM ${this.table}${limStr};`;
    }
}
const route = "GET /courses";
const prop = "onClick";
enroll(toUserId("U-101"), toCourseId("C-202"));
const rawTitle = "Advanced TypeScript";
assertNonEmpty(rawTitle, "Title");
const sql = new QueryBuilder().from("students").select("id", "name").limit(5).build();
console.log({ route, prop, title: rawTitle.toUpperCase(), sql });
export {};
//# sourceMappingURL=patterns.js.map