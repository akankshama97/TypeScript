let safeVal = "TypeScript";
if (typeof safeVal === "string") {
    console.log("Upper:", safeVal.toUpperCase());
}
function isApiUser(val) {
    return (typeof val === "object" &&
        val !== null &&
        "id" in val &&
        "name" in val &&
        typeof val.id === "number" &&
        typeof val.name === "string");
}
const parsed = JSON.parse('{"id": 7, "name": "Akanksha"}');
if (isApiUser(parsed)) {
    console.log(`User #${parsed.id}: ${parsed.name}`);
}
const rawText = "Learning TypeScript";
const textLen = rawText.length;
const palette = {
    primary: "#2563eb",
    secondary: [16, 185, 129],
};
console.log({ textLen, primary: palette.primary.toUpperCase(), green: palette.secondary[1] });
export {};
//# sourceMappingURL=unknown.js.map