interface Course {
  id: string;
  title: string;
  mentor: { name: string; rating: number };
  tags: string[];
}

type MentorInfo = Course["mentor"];
type Tag = Course["tags"][number];

type FormErrors<T> = {
  [K in keyof T]?: string;
};

type Mutable<T> = {
  -readonly [K in keyof T]: T[K];
};

type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};

type IsString<T> = T extends string ? true : false;
type UnwrapArray<T> = T extends (infer Item)[] ? Item : T;
type FnReturn<T> = T extends (...args: never[]) => infer R ? R : never;

const mentor: MentorInfo = { name: "Akanksha", rating: 5 };
const tag: Tag = "generics";
const errors: FormErrors<{ username: string; email: string }> = { email: "Invalid email" };

const point: Mutable<{ readonly x: number; readonly y: number }> = { x: 1, y: 2 };
point.x = 10;

const getters: Getters<{ name: string; age: number }> = {
  getName: () => "Akanksha",
  getAge: () => 20,
};

const isStr: IsString<"hello"> = true;
const num: UnwrapArray<number[]> = 100;

function hello() {
  return { ok: true };
}
const res: FnReturn<typeof hello> = { ok: true };

console.log({ mentor, tag, errors, point, isStr, num, res });
console.log(getters.getName(), getters.getAge());
