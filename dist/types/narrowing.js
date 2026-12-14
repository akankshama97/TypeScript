const theme = "dark";
function printId(id) {
    if (typeof id === "string") {
        console.log("String ID:", id.toUpperCase());
    }
    else {
        console.log("Numeric ID:", id.toFixed(0));
    }
}
function showLength(text) {
    if (!text) {
        console.log("Empty text");
        return;
    }
    console.log(`"${text}" length: ${text.length}`);
}
function move(animal) {
    if ("fly" in animal) {
        animal.fly();
    }
    else {
        animal.swim();
    }
}
function getAccess(role) {
    switch (role) {
        case "admin":
            return "Full access";
        case "editor":
            return "Read & write";
        case "viewer":
            return "Read only";
        default: {
            const check = role;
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
export {};
//# sourceMappingURL=narrowing.js.map