const marks: number[] = [85, 92, 78, 95];
const skills: Array<string> = ["HTML", "CSS", "JavaScript", "TypeScript"];

marks.push(99);

const mixedIds: (string | number)[] = [101, "A-102", 103, "B-104"];
const weekdays: readonly string[] = ["Mon", "Tue", "Wed", "Thu", "Fri"];

const firstSkill = skills[0];
const missingSkill = skills[20];

if (firstSkill !== undefined) {
  console.log("First skill:", firstSkill.toUpperCase());
}
console.log("Missing skill:", missingSkill ?? "Not found");

const doubled = marks.map((m) => m * 2);
const topMarks = marks.filter((m) => m >= 90);
const total = marks.reduce((sum, m) => sum + m, 0);

console.log({ marks, mixedIds, weekdays, doubled, topMarks, total });

const student: [string, number] = ["Akanksha", 101];
const [studentName, rollNo] = student;

type Point = readonly [x: number, y: number];
const origin: Point = [0, 0];

type ApiReply = readonly [status: number, message: string, data?: string];
const okReply: ApiReply = [200, "OK", "Loaded"];
const notFound: ApiReply = [404, "Not Found"];

console.log({ studentName, rollNo, origin, okReply, notFound });
