type Method = "GET" | "POST";
type Path = "/users" | "/courses";
type Route = `${Method} ${Path}`;

type EventName = "click" | "submit";
type HandlerProp = `on${Capitalize<EventName>}`;

declare const brandKey: unique symbol;
type Brand<T, Name extends string> = T & { readonly [brandKey]: Name };

type UserId = Brand<string, "UserId">;
type CourseId = Brand<string, "CourseId">;

const toUserId = (id: string): UserId => id as UserId;
const toCourseId = (id: string): CourseId => id as CourseId;

function enroll(userId: UserId, courseId: CourseId): void {
  console.log(`Enrolled ${userId} in ${courseId}`);
}

function assertNonEmpty(val: unknown, name: string): asserts val is string {
  if (typeof val !== "string" || val.trim() === "") {
    throw new Error(`${name} must be a non-empty string`);
  }
}

class QueryBuilder {
  private table = "";
  private cols: string[] = [];
  private limitVal: number | null = null;

  from(table: string): this {
    this.table = table;
    return this;
  }

  select(...cols: string[]): this {
    this.cols = cols;
    return this;
  }

  limit(n: number): this {
    this.limitVal = n;
    return this;
  }

  build(): string {
    const colStr = this.cols.length > 0 ? this.cols.join(", ") : "*";
    const limStr = this.limitVal !== null ? ` LIMIT ${this.limitVal}` : "";
    return `SELECT ${colStr} FROM ${this.table}${limStr};`;
  }
}

const route: Route = "GET /courses";
const prop: HandlerProp = "onClick";
enroll(toUserId("U-101"), toCourseId("C-202"));

const rawTitle: unknown = "Advanced TypeScript";
assertNonEmpty(rawTitle, "Title");

const sql = new QueryBuilder().from("students").select("id", "name").limit(5).build();
console.log({ route, prop, title: rawTitle.toUpperCase(), sql });
