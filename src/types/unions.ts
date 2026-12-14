// Intersection & Discriminated Unions
type WithId = { id: string };
type WithDates = { createdAt: string };
type AccountData = { username: string; email: string };

type UserRecord = WithId & WithDates & AccountData;

const user: UserRecord = {
  id: "U-100",
  username: "akanksha_m",
  email: "akanksha@example.com",
  createdAt: "2026-12-14",
};

type Circle = { kind: "circle"; radius: number };
type Rect = { kind: "rect"; width: number; height: number };
type Triangle = { kind: "triangle"; base: number; height: number };
type Shape = Circle | Rect | Triangle;

function getArea(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "rect":
      return shape.width * shape.height;
    case "triangle":
      return 0.5 * shape.base * shape.height;
    default: {
      const check: never = shape;
      return check;
    }
  }
}

type LoadState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

function renderState(state: LoadState<{ name: string; score: number }>): string {
  switch (state.status) {
    case "idle":
      return "Ready to load";
    case "loading":
      return "Loading...";
    case "success":
      return `Welcome ${state.data.name}, score: ${state.data.score}`;
    case "error":
      return `Failed: ${state.message}`;
  }
}

console.log(user.username, getArea({ kind: "circle", radius: 5 }).toFixed(2));
console.log(renderState({ status: "success", data: { name: "Akanksha", score: 98 } }));
console.log(renderState({ status: "error", message: "Network timeout" }));
