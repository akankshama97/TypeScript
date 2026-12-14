const user = {
    id: "U-100",
    username: "akanksha_m",
    email: "akanksha@example.com",
    createdAt: "2026-12-14",
};
function getArea(shape) {
    switch (shape.kind) {
        case "circle":
            return Math.PI * shape.radius ** 2;
        case "rect":
            return shape.width * shape.height;
        case "triangle":
            return 0.5 * shape.base * shape.height;
        default: {
            const check = shape;
            return check;
        }
    }
}
function renderState(state) {
    switch (state.status) {
        case "idle":
            return "Ready to load";
        case "loading":
            return "Loading...";
        case "success":
            return `Welcome ${state.data.name}, score: ${state.data.score}`;
        case "error":
            return `Failed: ${state.message}`;
    }
}
console.log(user.username, getArea({ kind: "circle", radius: 5 }).toFixed(2));
console.log(renderState({ status: "success", data: { name: "Akanksha", score: 98 } }));
console.log(renderState({ status: "error", message: "Network timeout" }));
export {};
//# sourceMappingURL=unions.js.map