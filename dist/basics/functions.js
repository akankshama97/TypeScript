function add(a, b) {
    return a + b;
}
const multiply = (a, b) => a * b;
function greet(name, title) {
    return title ? `Hello, ${title} ${name}` : `Hello, ${name}`;
}
function applyDiscount(price, percent = 10) {
    return price - (price * percent) / 100;
}
function sumAll(...nums) {
    return nums.reduce((acc, n) => acc + n, 0);
}
function logMessage(msg) {
    console.log(msg);
}
function fail(message) {
    throw new Error(message);
}
const subtract = (x, y) => x - y;
const divide = (x, y) => (y === 0 ? 0 : x / y);
function calculate(a, b, op) {
    return op(a, b);
}
function formatValue(val) {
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
export {};
//# sourceMappingURL=functions.js.map