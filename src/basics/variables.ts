const studentName: string = "Akanksha Maurya";
let score = 0;
score = 15;

let city: string;
city = "Lucknow";

const greeting = `Namaste, ${studentName}!`;
const age: number = 20;
const pi: number = 3.14;
const hex: number = 0xff;
const invalidMath: number = 0 / 0; // NaN

const isActive: boolean = true;
const hasPassed: boolean = score >= 10;

let middleName: string | null = null;
middleName = "Kumari";

let remark: string | undefined;
remark = "Good progress";

const bigCount: bigint = 9007199254740995n + 5n;
const key1: symbol = Symbol("id");
const key2: symbol = Symbol("id");

console.log({ greeting, city, age, pi, hex, invalidMath, isActive, hasPassed });
console.log({ middleName, remark, bigCount, sameSymbol: key1 === key2 });
