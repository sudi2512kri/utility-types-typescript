/* eslint-disable @typescript-eslint/no-unused-vars */
// The Utility Types which ship with TypeScript are built using the same
// features that we've already discussed. In fact, we used these utility
// types as examples as we discussed Mapped Types and Conditional Types.

// Your task is recreate each of these Utility Types from scratch. Try to
// figure out how to represent a particular utility type using what you've
// learned. If you aren't able to figure out how a type works, that's fine.
// Watch the solution video where I'll explain how each Utility Type works.

// Since we'll be replicating types that already exist in TypeScript, we'll
// run this with the `noLib` tsconfig.json option turned on. This disables
// all of the types which ship with TypeScript so we don't have any name
// collisions.

// Partial
// Create a mapped type which marks all of the properties of the passed
// in generic `T` as optional.

type OptionalFruit = Partial<{ name: string; color: string }>;
// type OptionalFruit = {
//   name?: string | undefined,
//   color?: string | undefined
// }

type Properties<T> = keyof T;
type Values<T> = T[Properties<T>];

type Partial<T> = {
    [P in Properties<T>]?: T[P];
}

// Required
// Create a mapped type which marks all of the properties of the passed in
// generic `T` as required.

// (Hint: This is the same as removing the optional modifier from
//  every property)

type RequiredFruit = Required<{ name?: string; color?: string }>;
// type RequiredFruit = {
//   name: string,
//   color: string
// }
type Required<T> = {
    [P in Properties<T>]-?: T[P];
}

// Readonly
// Create a mapped type which marks all of the properties of the passed
// in generic `T` as readonly.

type ReadonlyFruit = Readonly<{ name: string; color: string }>;
// type ReadonlyFruit = {
//   readonly name: string,
//   readonly color: string
// }
type Readonly<T> = {
    readonly [P in Properties<T>]: T[P]
}

// Record
// Create a mapped type which takes in two generics: `K` is a union type
// of property names and `T` is the value of those properties.

type FruitRecord = Record<"name" | "color", string>;
// type FruitRecord = {
//   name: string,
//   color: string
// }
type Record<T extends string | number | symbol, K> = {
    [P in T]: K
}

// Exclude
// Create a conditional type which takes in two generics: `T` is a Union,
// and `U` is a Union. Exclude from `T` types that are assignable to `U`.

type ExcludedValues = Exclude<"a" | "b" | "c", "c">;
// type ExcludedValues = "a" | "b"
type Exclude<T, U> = T extends U ? never : T;

// Extract
// Create a conditional type which takes in two generics: `T` is a Union,
// and `U` is a Union. Extract from `T` types that are assignable to `U`.
// (Hint: This is opposite of Exclude)

type ExtractedValues = Extract<"a" | "b" | "c", "c">;
// type ExtractedValues = "c"
type Extract<T, U> = T extends U ? T : never;

// Pick
// Create a mapped type which takes in two generics: `T` is an interface,
// and `K` is a Union of literal types that represent some of the keys
// of `T`. This mapped type constructs a type which only has the properties
// that are in the Union `K`, removing the other properties.

type PickedValues = Pick<
  { name: string; color: string; sweetness: number },
  "name" | "color"
>;
// type PickedValues = {
//   name: string,
//   color: string
// }
type Pick<T, K extends keyof T> = {
    [P in K]: T[K]
}

// Omit
// Create a type which takes in two generics: `T` is an interface and `K`
// is a Union of literal types that represent keys. This type constructs
// a type which has all of the properties of `T` except those listed in `K`.
// (Hint: This can be done by combining `Pick` and `Exclude`)

type OmittedValues = Omit<
  { name: string; color: string; sweetness: number },
  "name" | "color"
>;
// type OmittedValues = {
//   sweetness: number,
// }

type Omit<T, K> = Pick<T, Exclude<keyof T, K>>;

// NonNullable
// Create a conditional type which excludes null and undefined from the
// passed in generic `T`.

type NonNullValue = NonNullable<string | null | undefined>;
// type NonNullValue = string
type NonNullable<T> = T extends null | undefined ? never : T;

// This function is here for the examples, you don't need to do anything with it.
function parseFloat(string: string, radix?: number): number {
    return 8;
};

// Parameters
// Create a conditional type that uses the `infer` keyword to return the
// inferred parameters of the passed in generic `T`. `T` should have a type
// constraint that ensures it is a function.

type FunctionParameters = Parameters<typeof parseFloat>;
// type FunctionParameters = [string: string]
type Parameters<T extends (arg1: any, arg2?: any) => number> = T extends (string: infer R, arg2?: any) => number ? [string: R] : never;

type Parameters2<T extends (...params: any) => any> = T extends (
  ...params: infer R
) => any
  ? R
  : never;
type FunctionParameters2 = Parameters2<typeof parseFloat>;
// ReturnType
// Create a conditional type that uses the `infer` keyword to return the
// inferred return type of the passed in generic `T`. `T` should have a type
// constraint that ensures it is a function.

type FunctionReturn = ReturnType<typeof parseFloat>;
// type FunctionReturn = number
type ReturnType<T extends (...args:any) => any> = T extends (...args: any)=>infer R ? R : any;

type ReturnType2<T extends (...params: any) => any> = T extends (...params: any) => infer R? R: never;
type FunctionReturn2 = ReturnType2<typeof parseFloat>;