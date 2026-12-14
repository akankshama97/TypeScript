type Theme = "light" | "dark" | "system";
type Role = "admin" | "editor" | "viewer";

const theme: Theme = "dark";

function printId(id: string | number): void {
  if (typeof id === "string") {
    console.log("String ID:", id.toUpperCase());
  } else {
    console.log("Numeric ID:", id.toFixed(0));
  }
}

function showLength(text: string | null | undefined): void {
  if (!text) {
    console.log("Empty text");
    return;
  }
  console.log(`"${text}" length: ${text.length}`);
}

type Bird = { name: string; fly: () => void };
type Fish = { name: string; swim: () => void };

function move(animal: Bird | Fish): void {
  if ("fly" in animal) {
    animal.fly();
  } else {
    animal.swim();
  }
}

function getAccess(role: Role): string {
  switch (role) {
    case "admin":
      return "Full access";
    case "editor":
      return "Read & write";
    case "viewer":
      return "Read only";
    default: {
      const check: never = role;
      return check;
    }
  }
}

console.log("Theme:", theme);
printId("abc-42");
printId(42);
showLength(null);
showLength("Akanksha");
move({ name: "Sparrow", fly: () => console.log("Flying") });
move({ name: "Nemo", swim: () => console.log("Swimming") });
console.log(getAccess("admin"), "|", getAccess("viewer"));
