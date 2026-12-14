const mentor = {
    id: "M-01",
    name: "Rahul Verma",
    age: 30,
    skills: ["TypeScript", "React"],
    createdAt: new Date("2026-01-10"),
    teach(topic) {
        return `${this.name} teaches ${topic}`;
    },
};
const config = { theme: "dark", lang: "en-IN" };
const hasWord = (text, word) => text.toLowerCase().includes(word.toLowerCase());
function showPerson(p) {
    console.log(`[${p.id}] ${p.name} (${p.age})`);
}
const staff = { id: "S-12", name: "Priya", age: 25, dept: "Tech" };
showPerson(staff);
console.log(mentor.teach("Interfaces"));
console.log(config, "| Has 'script'?", hasWord("TypeScript", "script"));
export {};
//# sourceMappingURL=interfaces.js.map