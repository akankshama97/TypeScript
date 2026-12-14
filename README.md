# TypeScript Practice

Personal TypeScript practice files organized by topic, from basics to advanced concepts.

## Compile & Run

```powershell
npx tsc
node dist/basics/variables.js
```

Watch mode while practicing:
```powershell
npx tsc --watch
```

## Folders

- `src/basics/`
  - `variables.ts` — `let`, `const`, primitives, `null`, `undefined`, `bigint`, `symbol`
  - `arrays.ts` — typed arrays, `readonly`, safe indexing, array methods, tuples
  - `objects.ts` — object types, `type` aliases, optional & `readonly` properties, `Record`
  - `functions.ts` — parameters, return types, defaults, rest params, `void`, `never`, overloads

- `src/types/`
  - `unions.ts` — intersections (`&`), discriminated unions, state modeling
  - `interfaces.ts` — `interface`, `extends`, declaration merging, structural typing
  - `enums.ts` — numeric & string `enum`, `as const`, `keyof typeof`
  - `narrowing.ts` — literals, `typeof`, truthiness, `in`, exhaustive `switch`
  - `unknown.ts` — `unknown`, type predicates, `as`, `satisfies`

- `src/oop/`
  - `classes.ts` — access modifiers, shorthand constructors, getters & setters
  - `inheritance.ts` — `extends`, `implements`, `abstract` classes

- `src/advanced/`
  - `generics.ts` — generic functions, constraints, `keyof`, generic classes
  - `utilities.ts` — `Partial`, `Required`, `Readonly`, `Pick`, `Omit`, `Record`, `Exclude`, `Extract`, `NonNullable`, `ReturnType`, `Parameters`, `Awaited`
  - `mapped-types.ts` — indexed access, mapped types, key remapping, conditional types, `infer`
  - `patterns.ts` — template literal types, branded types, `asserts`, builder pattern
  - `async.ts` — `Promise`, `async`/`await`, `Result` pattern, `Promise.all`, `Promise.allSettled`

- `src/project/`
  - `types.ts` — shared types & `export type`
  - `repo.ts` — generic `Repo<T>` with `import type`
  - `main.ts` — Study Tracker app
