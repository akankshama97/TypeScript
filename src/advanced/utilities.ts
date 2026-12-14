interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "student" | "mentor";
  passwordHash: string;
}

const akanksha: User = {
  id: "U-1",
  name: "Akanksha",
  email: "akanksha@example.com",
  role: "student",
  passwordHash: "hash_123",
};

function updateUser(user: User, changes: Partial<Omit<User, "id">>): User {
  return { ...user, ...changes };
}

type UserCard = Pick<User, "id" | "name" | "role">;
type PublicUser = Omit<User, "passwordHash">;

interface DraftConfig {
  host?: string;
  port?: number;
}

const promoted = updateUser(akanksha, { role: "mentor" });
const config: Required<DraftConfig> = { host: "localhost", port: 3000 };
const frozen: Readonly<User> = akanksha;

const card: UserCard = { id: "U-1", name: "Akanksha", role: "student" };
const publicProfile: PublicUser = {
  id: "U-1",
  name: "Akanksha",
  email: "akanksha@example.com",
  role: "student",
};

const roleLabels: Record<User["role"], string> = {
  admin: "Administrator",
  student: "Student",
  mentor: "Mentor",
};

type AppEvent = "click" | "hover" | "keydown";
type MouseEventOnly = Exclude<AppEvent, "keydown">;
type KeyOrClick = Extract<AppEvent, "keydown" | "click" | "drag">;
type CleanName = NonNullable<string | null | undefined>;

function makeOrder(item: string, qty: number) {
  return { id: "ORD-1", item, qty };
}

type Order = ReturnType<typeof makeOrder>;
type OrderArgs = Parameters<typeof makeOrder>;

const args: OrderArgs = ["Keyboard", 2];
const order: Order = makeOrder(...args);

async function getMarks(): Promise<number> {
  return 95;
}
type Marks = Awaited<ReturnType<typeof getMarks>>;

const ev1: MouseEventOnly = "click";
const ev2: KeyOrClick = "keydown";
const clean: CleanName = "Akanksha";
const marks: Marks = 95;

console.log(promoted.role, config, frozen.name, card, publicProfile.email);
console.log(roleLabels[promoted.role], ev1, ev2, clean, order, marks);
