function wrap<T>(value: T): T[] {
  return [value];
}

function firstItem<T>(items: readonly T[]): T | undefined {
  return items[0];
}

function pair<K, V>(key: K, value: V): { key: K; value: V } {
  return { key, value };
}

interface HasLength {
  length: number;
}

function showLength<T extends HasLength>(item: T): number {
  return item.length;
}

function getProp<T extends object, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

interface Page<T, M = { total: number }> {
  items: T[];
  meta: M;
}

class Box<T> {
  private list: T[] = [];

  add(item: T): void {
    this.list.push(item);
  }

  all(): readonly T[] {
    return this.list;
  }
}

const course = { title: "TypeScript", lessons: 18 };
const page: Page<string> = { items: ["Vars", "Arrays"], meta: { total: 2 } };

const numBox = new Box<number>();
numBox.add(10);
numBox.add(20);

console.log(wrap(42), firstItem(["Mango", "Apple"]));
console.log(pair("score", 98), showLength("TypeScript"));
console.log(getProp(course, "title"), page.meta.total, numBox.all());
