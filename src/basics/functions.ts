function add(a: number, b: number): number {
  return a + b;
}

const multiply = (a: number, b: number): number => a * b;

function greet(name: string, title?: string): string {
  return title ? `Hello, ${title} ${name}` : `Hello, ${name}`;
}

function applyDiscount(price: number, percent = 10): number {
  return price - (price * percent) / 100;
}

function sumAll(...nums: number[]): number {
  return nums.reduce((acc, n) => acc + n, 0);
}

function logMessage(msg: string): void {
  console.log(msg);
}

function fail(message: string): never {
  throw new Error(message);
}

type MathOp = (x: number, y: number) => number;
const subtract: MathOp = (x, y) => x - y;
const divide: MathOp = (x, y) => (y === 0 ? 0 : x / y);

function calculate(a: number, b: number, op: MathOp): number {
  return op(a, b);
}

function formatValue(val: string): string;
function formatValue(val: number): string;
function formatValue(val: string | number): string {
  if (typeof val === "string") {
    return val.trim().toUpperCase();
  }
  return `Rs. ${val.toFixed(2)}`;
}

logMessage(`Add: ${add(12, 18)} | Multiply: ${multiply(6, 7)}`);
console.log(greet("Akanksha"), "|", greet("Akanksha", "Ms."));
console.log("Discount:", applyDiscount(1000), "|", applyDiscount(1000, 25));
console.log("Sum:", sumAll(10, 20, 30, 40));
console.log("Calc:", calculate(50, 15, subtract), "|", calculate(50, 5, divide));
console.log(formatValue("  typescript  "), "|", formatValue(499.5));

void fail;
