let safeVal: unknown = "TypeScript";
if (typeof safeVal === "string") {
  console.log("Upper:", safeVal.toUpperCase());
}

type ApiUser = { id: number; name: string };

function isApiUser(val: unknown): val is ApiUser {
  return (
    typeof val === "object" &&
    val !== null &&
    "id" in val &&
    "name" in val &&
    typeof (val as { id: unknown }).id === "number" &&
    typeof (val as { name: unknown }).name === "string"
  );
}

const parsed: unknown = JSON.parse('{"id": 7, "name": "Akanksha"}');
if (isApiUser(parsed)) {
  console.log(`User #${parsed.id}: ${parsed.name}`);
}

const rawText: unknown = "Learning TypeScript";
const textLen = (rawText as string).length;

type Colors = Record<"primary" | "secondary", string | [number, number, number]>;
const palette = {
  primary: "#2563eb",
  secondary: [16, 185, 129],
} satisfies Colors;

console.log({ textLen, primary: palette.primary.toUpperCase(), green: palette.secondary[1] });
