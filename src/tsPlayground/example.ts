import React, { createElement, type KeygenHTMLAttributes } from "react";

let a: {
  b: number;
  c?: string;
  [key: number]: boolean;
};
a = { b: 1 }; // b is anumber , c is optional
// and [key : number] : boolean means : the key type has to be a number and it's value type has to be a boolean
a = { b: 1, 10: true }; // key is a number type and it's value is a boolean type
a = { b: 1, c: `1` }; // fine
a = { b: 1, 8: true, 10: true, 12: true, 14: true, 16: true, 18: true }; // type sting is not assignable to boolean
let arr: [number[], number[], number[]?] = [[1], [2], [4, 5, 56, 676, 7]];
let tuple: [number[], number[], number[]?] = [
  [1, 2, 3, 34, 45, 5],
  [2],
  [3, 1, 3, 4, 5, 6, 7, 7, 9],
];
let tuple2: [number, number, number[]] = [
  1,
  2,
  [3, 4, 4, 5, 5, 6, 4, 4, 5, 5, 6, 4, 4, 5, 5, 6],
];
function greet(name: string, lastName: string = `shitovic`) {
  return "hello" + name + lastName;
  //  if last name is present , concat it with name + '' + last name
  // if not jyst use (""), otherwise it will output (hello name undefined), since string + undefined  passes
}
let g = greet("name"); // this is fine
let f = greet("name", "last name"); // this is also fine
type Context = {
  userId?: string;
  AppId?: string;
};
function log(time: number, message: string, context: Context = {}) {
  let Time = Date.now() - time;
  console.log(
    Time,
    message,
    context
      ? context
      : (context = { userId: "defult id", AppId: "defult app id" }),
  );
}
log(Date.now(), "usre logged", { userId: "400", AppId: "500" }); // 500 user 400 500
log(Date.now(), "user logged out"); // 500 user logged out defult id defult app id
function reverse(this: number[]) {
  return this.reverse();
}
reverse.apply([1, 2, 3, 4, 5, 6]);
function useBigCaps(this: string) {
  return this.toUpperCase();
}
useBigCaps.call(`small penis`);
function toggle(this: boolean) {
  return !this;
}
toggle.call(true);

// call signature

type Reverse = (arg: number[]) => number[];
let reverseArr: Reverse = (arg) => arg.reverse();
reverseArr([1, 2, 3, 4, 5, 6, 7]);
//
type useSmallCaps = (small: string) => string;
let smallCases: useSmallCaps = (small) => small.toLowerCase();
smallCases(`BIG PENIS`);
//
type toggleForNoReason = (arg: boolean) => boolean;
let toglleToTrue: toggleForNoReason = (falsey) => !falsey;
toglleToTrue(false);

type Double = {
  (x: string): string;
  (x: number): number;
};
const double: Double = (arg: string | number): any => {
  if (typeof arg === "string") {
    return arg + arg;
  }
  return arg * arg;
};
type Circle = { kind: "circle"; radius: number };
type Rect = { kind: "rect"; width: number; height: number };
// the function must be assignable to every signature in the type,
// Use the declaration form by default for a standalone function.
// Use the expression form when the function has to live in a variable,
// an object property, or a callback typed by an existing overloaded type,
// where you can’t write overload lines.

function makeShape(kind: "circle", radius: number): Circle;
function makeShape(kind: "rect", width: number, height: number): Rect;
function makeShape(
  kind: `circle` | "rect",
  w: number,
  h?: number,
): Circle | Rect {
  if (kind === `circle`) {
    return { kind: "circle", radius: w };
  }
  return { kind: "rect", width: w, height: h! };
}

// function filter(arg: string[], f: (item: string) => boolean): string[];
// function filter(arg: number[], f: (item: number) => boolean): number[];
// function filter(arg: object[], f: (item: object) => boolean): object[];
// function filter(
//   param: (string | number | object)[],
//   callBck: (item: any) => boolean,
// ): (string | number | object)[] {
//   let result: (string | number | object)[] = [];
//   for (let item of param) {
//     if (callBck(item) === true) {
//       result.push(item);
//     }
//   }
//   return result;
// }

let name: string[] = [`a`, `a`, `a`, `a`];
let num: number[] = [1, 2, 3, 4, 5, 6];
let obj: { name: string }[] = [
  { name: `a` },
  { name: `a` },
  { name: `a` },
  { name: `a` },
];

// type Filter = {
//   (arg: string[], f: (item: string) => boolean): string[];
//   (arg: number[], f: (item: number) => boolean): number[];
//   (arg: object[], f: (item: object) => boolean): object[];
// };

// const filter = ((
//   param: (string | number | object)[],
//   cb: (item: string | number | object) => boolean,
// ) => {
//   let result: (string | number | object)[] = [];
//   return result;
// }) as Filter;

// function filter(param: string[], f: (item: string) => boolean): string[];
// function filter(param: number[], f: (item: number) => boolean): number[];
// function filter(param: object[], f: (item: object) => boolean): object[];
// function filter(
//   param: (string | number | object)[],
//   f: (item: any) => any,
// ): (string | number | object)[] {
//   let result: (string | number | object)[] = [];
//   return result;
// }
// let filterdString: string[] = filter(name, (_) => _.includes(`a`));
// let filterdNumberd: number[] = filter(num, (_) => _ === 1);
// let filterdObject: { name: string }[] = filter(obj, (_) => _.name);
// // error;
// // this is overloads limit if i have {key:type} , i have to specify it in overloads

// type Filter = {
//   (arg: string[], f: (a: string) => boolean): string[];
//   (arg: number[], f: (a: number) => boolean): number[];
//   (arg: object[], f: (a: object) => boolean): object[];
// };
// const filter = ((
//   param: (string | number | object)[],
//   callBck: (p: any) => boolean,
// ) => {
//   let result: (string | number | object)[] = [];
//   // do filter operation here
//   return result;
// }) as Filter;
// type Filter = {
//   <I, O>(arg: I[], f: (param: I) => boolean): O[];
// };
// const filter: Filter = (arg, f) => {
//   let result = []!;
//   return result;
// };
// let filterdNum = filter([1, 2, 3, 4, 5], (_) => _ === 1);
// let filterdString = filter([`a`, `a`, `a`, `a`], (_) => _.includes(`a`));
// let filterdBoolean = filter([true, false, true, false], (_) => _ === true);

// const filter = <T, O>(param: T[], f: (item: T) => boolean): O[] => {
//   let result: O[] = [];
//   return result;
// };

// type Filter<T> = {
//   (param: T[], f: (item: T) => boolean): T[];
// };
// const filter: Filter<string> = (param, f) => {
//   let result: string[] = [];
//   return result;
// };
// let filterdString = filter([`a`, `a`, `a`, `a`], (_) => _.includes(`a`));

// const mapper = <I, O>(param: I[], f: (item: I) => O): O[] => {
//   let result: O[] = [];
//   // mappin operation
//   return result;
//   // in this case the input arrey and output arrey can be diffrent types , sice f , does some fuckery to it
// }

type TreeNode = {
  value: string;
};
type LeafNode = TreeNode & {
  isLeaf: true;
};
type InnerNode = TreeNode & {
  children: [TreeNode] | [TreeNode, TreeNode];
};
function mapNode<T extends TreeNode>(node: T, f: (value: string) => string): T {
  return { ...node, value: f(node.value) };
}
//1 => a , b should be passed outside an arrey , since ..tags
// a , 3 , cant be joined , tags is string[]
/// greet expects atleast one argument , greet(name) , greeting is optional and ...tags could be an empty arrey
// 2 =>  ts checks actual params against overload params top to bottom ,string vs unknown passes ,
// function wrap(x: string): string[];
// function wrap(x: number): number[];
// function wrap(x: unknown): unknown[] {
//   return [x];
// }

//3 =>
// f() fails bc it lacks 1 arg
// f.call({count:0},5) fails bc , if u destruct count , based on Counter u'll need a inc property

//4 =>

// fn2 takes the output of fn1 as argument which is type(O) , then produces the final output F
function pipe<I, O, F>(fn1: (param: I) => O, fn2: (param: O) => F) {
  return function (args: I) {
    let result: O = fn1(args);
    return fn2(result);
  };
}
const len = pipe(
  (s: string) => s.trim(),
  (s) => s.length,
);
// len: (a: string) => number
pipe(
  (s: string) => s.length,
  (s) => s.toUpperCase(),
); // must error

type hasLength = {
  length: number;
};

function longestOf<I extends hasLength>(param: I[]): I | undefined {
  if (param.length === 0) {
    return undefined;
  }
  return param.reduce((longest, current) =>
    current.length > longest.length ? current : longest,
  );
}

longestOf(["a", "abc"]); // string | undefined
longestOf([[1], [1, 2]]); // number[] | undefined
longestOf(["a", [1, 2]]); // ? both have lengths , so they pass
longestOf([1, 2]); // must error , 1 ,2 dont have length property

// write a overload signature that takes one argument , we call end point ,
// this parameter is mandetory ,function iterates untill the end
// second parameter is optional and if passed in covarianceocation , function returns the range between them
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rect"; width: number; height: number }
  | { kind: "tri"; base: number; height: number };

const area = (shape: Shape): number => {
  switch (shape.kind) {
    case `circle`:
      return Math.PI * shape.radius * 2;
    case `rect`:
      return shape.width * shape.height;
    case `tri`:
      return shape.base * shape.height;
    default:
      const check: never = shape;
      return check;
  }
};

function describe(this: { name: string }, greeting: string): string {
  return `${greeting} ${this.name}`;
}

describe("hi"); // this should be type object literal {name:string} , not void
describe.call({ name: "a" }, "hi"); //fine

const bound = describe.bind({ name: "a" }); // the newly created function expects this:{name:string} type , as it's this
bound("hey");

// function partial<L, R extends unknown[], output>(
//   fn: (...param: [L, ...R]) => output,
//   left: L,
// ) {
//   return function (...right: R) {
//     return fn(left, ...right);
//   };
// }
// whats the diffrence between the two , and whats wrong with the first one ?
// first one is fine just looks stupid
function partial<L, R extends unknown[], output>(
  fn: (param: L, ...rest: R) => output,
  fixed: L,
) {
  return function (...right: R) {
    return fn(fixed, ...right);
  };
}
const add = (...args: number[]) =>
  args.reduce((prev, current) => prev + current);

let added = partial(add, 1);
added(2, 2, 2, 2, 2);

// function memoize<T extends unknown[], output>(fn: (...params: T) => output) {
//   const cache = new Map();
//   return function (...params: T) {
//     if (cache.has(params.toString())) {
//       return cache.get(params.toString());
//     }
//     let key = params.toString();
//     let result = fn(...params);
//     cache.set(key, result);
//     return result;
//   };
// }
// whats wrong ?
// Map needs annotated types , since string is here as key and out put is any : Map<string,output>()
// toString() is not optimal for key use JSON.stringify() instead :

// fixed version :

function memoize<T extends unknown[], output>(fn: (...params: T) => output) {
  const cache = new Map<string, output>();
  return function (...params: T) {
    let key = JSON.stringify(params);
    if (cache.has(key)) {
      return cache.get(key);
    }
    let result = fn(...params);
    cache.set(key, result);
    return result;
  };
}

let egg = [1, `2`];
const good = JSON.stringify(egg);
const bad = egg.toString();
console.log(good, ` :good`, bad, `  : bad`);

function format(params: Date): string;
function format(params: Date, version?: "short" | `long`): string;
function format(params: number): string;
function format(params: number[]): string;
function format(params: number, decimals?: number): string;
function format(
  param: Date | number | number[],
  decimal_version?: number | `short` | `long`,
): string {
  if (param instanceof Array) {
    param.map((p: number) => p.toString());
  }
  return param.toLocaleString();
}

format(5); // string
format(5, 2); // string  (number of digits)
format(new Date()); // string
format(new Date(), "short"); // string  ("short" | "long")
format([1, 2, 3]); // string[]  (each number formatted)

format(5, "short"); // must error
format(new Date(), 2); // must error

function timed<owner, T extends unknown[], output>(
  fn: (this: owner, ...params: T) => output,
) {
  let start = Date.now();
  return function (this: owner, ...params: T) {
    return { result: fn.apply(this, params), ms: Date.now() - start };
  };
}

function inc(this: { count: number }, by: number): number {
  this.count += by;
  return this.count;
}

const timedInc = timed(inc);
const c = { count: 0, inc: timedInc };
c.inc(2); // { result: number; ms: number }
timed(inc)(2);
c.inc("2"); // must error

function withLast<F, R extends unknown[], output>(
  fn: (...param: [...R, F]) => output,
  fixed: F,
) {
  return function (...rest: R) {
    return fn(...rest, fixed);
  };
}

const greeter = (greeting: string, name: string, punct: string) =>
  greeting + name + punct;

const hello = withLast(greeter, "!"); // (greeting: string, name: string) => string
hello("hi ", "sam"); // "hi sam!"
hello("hi "); // must error
withLast(greet, 1); // must error

function piper(
  fn: (param: string) => number,
  fn2: (param: number) => boolean,
): boolean;
function piper(
  fn: (param: string) => number,
  fn2: (param: number) => boolean,
  fn3: (param: boolean) => string,
): any;
function piper(
  fn: (param: string) => number,
  fn2: (param: number) => boolean,
  fn3?: (param: boolean) => string,
): any {
  return function (params: string) {
    if (fn3) {
      return fn3(fn2(fn(params)));
    }
    return fn2(fn(params));
  };
}
const p2 = piper(
  (s: string) => s.length,
  (n) => n > 3,
);
// (a: string) => boolean

const p3 = piper(
  (s: string) => s.length,
  (n) => n > 3,
  (b) => (b ? "long" : "short"),
);
// (a: string) => string

piper(
  (s: string) => s.length,
  (n) => n.toUpperCase(),
); // must error
type existinUser = {
  id: string | number;
  name: string;
};

const user: existinUser = {
  id: 1,
  name: `mar`,
};

let deleteUser: (param: { id?: number | string; name: string }) => void = (
  param,
) => {
  delete param.id;
};

deleteUser(user);

// type of param is {id : number | string | undefined , name : string}
// type of user we pass to this function is {id:number , name : string}
// user's type is a subtype of params's type so ts lets it fly
// the problem is user after having it's id deleted is {name:string}
// but ts still considers {id:number | string  , name:String}
// so this compiles , but if u want to read id at runtime it throws
// subtype <:
// supertype >:
type source = {
  (this: `a`, param1: `a`, param2: 1, param3: true): string[];
};

type target = {
  (this: string, param1: string, param2: number, param3: boolean): [`b`];
};
declare let fA: source;
declare let fB: target;

fA = fB; // OK: type target <: type source, so fB fits into fA

//Covariance:
type covariance<T> = () => T;

declare let source: covariance<target>;
declare let target: covariance<source>;

source = target; // ERROR: right's return (type source) must be <: left's return (type target), but target <: source
target = source; // OK: right's return (type target) <: left's return (type source)
//Contravariance
type contravariance<T> = (param: T) => {};

declare let s: contravariance<source>;
declare let t: contravariance<target>;

s = t; // ERROR: right's param (type target) must be >: left's param (type source), but target <: source
t = s; // OK: right's param (type source) >: left's param (type target)
//Invariance
type invariance<T> = (param: T) => T;

declare let i1: invariance<source>;
declare let i2: invariance<target>;

i1 = i2; // ERROR: parameter, right's (target) must be >: left's (source), but target <: source
i2 = i1; // ERROR: return, right's (source) must be <: left's (target), but target <: source
//Bivariance (method syntax)
type bivariance<T> = { m(param: T): void };

declare let b1: bivariance<source>;
declare let b2: bivariance<target>;

b1 = b2; // OK, but unsafe: parameters are checked in both directions
b2 = b1; // OK
type APIResponse = {
  user: {
    userId: string;
    friendList: {
      count: number;
      friends: {
        firstName: string;
        lastName: string;
      }[];
    };
  };
};
type FriendList = keyof APIResponse[`user`]; // user-id ,friendList
type FriendListKeys = keyof APIResponse[`user`][`friendList`]; // count , friends;
type Get = {
  <O extends object, K1 extends keyof O>(o: O, k1: K1): O[K1];
  <O extends object, K1 extends keyof O, K2 extends keyof O[K1]>(
    o: O,
    k1: K1,
    k2: K2,
  ): O[K1][K2];
  <
    O extends object,
    K1 extends keyof O,
    K2 extends keyof O[K1],
    K3 extends keyof O[K1][K2],
  >(
    o: O,
    k1: K1,
    k2: K2,
    k3: K3,
  ): O[K1][K2][K3];
};
type Account = {
  id: number;
  isEmployee: boolean;
  notes: string[];
};
// Make all fields optional
type optionalAcount = {
  [k in keyof Account]?: Account[k];
};

// Make all fields nullable
type nullableAcounts = {
  [k in keyof Account]: Account[k] | null;
};
// Make all fields read-only
type read_onlyAcount = {
  readonly [k in keyof Account]: Account[k];
};
// Make all fields writable again (equivalent to Account)
type writeable_onlyAcount = {
  -readonly [k in keyof Account]: Account[k];
};
// Make all fields required again (equivalent to Account)
type required_Acount = {
  [k in keyof Account]-?: Account[k];
};
