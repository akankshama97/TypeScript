interface Person {
  readonly id: string;
  name: string;
  age: number;
  bio?: string;
}

interface Timestamps {
  createdAt: Date;
}

interface Mentor extends Person, Timestamps {
  skills: string[];
  teach(topic: string): string;
}

const mentor: Mentor = {
  id: "M-01",
  name: "Rahul Verma",
  age: 30,
  skills: ["TypeScript", "React"],
  createdAt: new Date("2026-01-10"),
  teach(topic) {
    return `${this.name} teaches ${topic}`;
  },
};

// Declaration merging
interface AppConfig {
  theme: "light" | "dark";
}
interface AppConfig {
  lang: string;
}

const config: AppConfig = { theme: "dark", lang: "en-IN" };

interface WordCheck {
  (text: string, word: string): boolean;
}
const hasWord: WordCheck = (text, word) =>
  text.toLowerCase().includes(word.toLowerCase());

function showPerson(p: Person): void {
  console.log(`[${p.id}] ${p.name} (${p.age})`);
}

const staff = { id: "S-12", name: "Priya", age: 25, dept: "Tech" };
showPerson(staff);

console.log(mentor.teach("Interfaces"));
console.log(config, "| Has 'script'?", hasWord("TypeScript", "script"));
