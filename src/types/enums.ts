enum Priority {
  Low,
  Medium,
  High,
}

enum OrderStatus {
  Pending = "PENDING",
  Shipped = "SHIPPED",
  Delivered = "DELIVERED",
}

const HttpCode = {
  OK: 200,
  Created: 201,
  BadRequest: 400,
  NotFound: 404,
} as const;

type StatusCode = (typeof HttpCode)[keyof typeof HttpCode];

function handleHttp(code: StatusCode): string {
  return code < 400 ? `Success (${code})` : `Error (${code})`;
}

const LANGUAGES = ["TypeScript", "Python", "Go", "Rust"] as const;
type Language = (typeof LANGUAGES)[number];

function pickLanguage(lang: Language): void {
  console.log("Language:", lang);
}

console.log("Priority:", Priority.High, Priority[2]);
console.log("Order:", OrderStatus.Shipped);
console.log(handleHttp(HttpCode.OK));
pickLanguage("TypeScript");
