function wrap(value) {
    return [value];
}
function firstItem(items) {
    return items[0];
}
function pair(key, value) {
    return { key, value };
}
function showLength(item) {
    return item.length;
}
function getProp(obj, key) {
    return obj[key];
}
class Box {
    list = [];
    add(item) {
        this.list.push(item);
    }
    all() {
        return this.list;
    }
}
const course = { title: "TypeScript", lessons: 18 };
const page = { items: ["Vars", "Arrays"], meta: { total: 2 } };
const numBox = new Box();
numBox.add(10);
numBox.add(20);
console.log(wrap(42), firstItem(["Mango", "Apple"]));
console.log(pair("score", 98), showLength("TypeScript"));
console.log(getProp(course, "title"), page.meta.total, numBox.all());
export {};
//# sourceMappingURL=generics.js.map