const mentor = { name: "Akanksha", rating: 5 };
const tag = "generics";
const errors = { email: "Invalid email" };
const point = { x: 1, y: 2 };
point.x = 10;
const getters = {
    getName: () => "Akanksha",
    getAge: () => 20,
};
const isStr = true;
const num = 100;
function hello() {
    return { ok: true };
}
const res = { ok: true };
console.log({ mentor, tag, errors, point, isStr, num, res });
console.log(getters.getName(), getters.getAge());
export {};
//# sourceMappingURL=mapped-types.js.map