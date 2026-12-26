**null =>** absence of value

```ts
function a(arg) {
  if (arg) {
    return arg;
  }
  return null;
}
```

**undefined =>** a varible that has not been defined yet

```ts
function b() {
  return undefined;
}
```

**never =>** the function never finishes normally , will never return

**`never` is the bottom type. That means it is assignable to every other type, but no type is assignable to never**

```ts
declare let a: any;
declare let b: never;
a = b; // fine
b = a; // error
```

```ts
function c() {
  while (true) {
    doSomthing();
  }
}
// or explicitlly
function c(): never {
  while (true) {
    doSomthing();
  }
} // the code after c() is unreachable
```

_or_

```ts
function c() {
  throw Error(`i always throw`);
}
```

**void =>** a function that does not have a return statement
_when a function type returns void, any function is assignable whatever it returns_

```ts
function d() {
  let b = a + c;
  let c = b + d;
}
```

never vs unknown :
Can I put a value into it? `unknown`: yes, always.
_`never`:no, never._
Can I take a value out of it into another type?
_`unknown`: no (only into `unknown` and any).`never`: yes, always._

```ts
declare let u: undefined;
declare let k: unknown;
declare let n: never;

let s1: string = u; // error: undefined is not a string
let s2: string = k; // error: k could be anything, so it might not be a string
let s3: string = n; // fine: never has no values, nothing can mismatch
k = n; // fine: unknown accepts everything
k = u; // fine: unknown accepts everything
n = k; // error: never accepts nothing
n = u; // error: never accepts nothing
u = n; // fine: never is assignable to every type
```

# Formal Parameter Annotations :

_the parameters u give ur function in decleration is `formal parameters` and the ones u give it in invocation is `actual parameters`_**Formal parameters Annotation is mandetory (if ts can't infer their type)and the actual parameters are compared against formal one's types**

_A function may take fewer parameters than the type provides_
**named function** :

```ts
function greet(name: string) {
  return "hello" + name;
}
```

**function expression** :

```ts
let greet = function (name: string) {
  return "hello" + name;
};
```

**Arrow function expression** :

```ts
let greet = (name: string) => "hello" + name;
```

_if u forget a parameter in invocation or pass the wrong type ts will give u shit about it_

# Optional and Default Parameters :

**optional parameters =>**

```ts
function greet(name: string, lastName?: string) {
  return `hello` + firstName + "" + lastname;
}
```

_in invocation if u dont pass the optional parameter it goas through error free , and if pass and paramter it will use the one u passed_

**defult parameters =>**

```ts
function greet(name: string, lastName: string = "shitovic") {
  return `hello` + firstName + lastname;
}
```

_in invoaction if u dont pass the defult value , greet() uses it's defult one , if u pass a parameter it replaces the defult one_

# Rest operator =>

_we can use `rest operator `to make the function take any number of argumentsa function can take only one In a parameter list, a rest parameter must be last._

```ts
function sumVariadic(...numbers: number[]): number {
  // how many number u pass to it will be gatherd into one arrey
  return numbers.reduce((total, n) => total + n, 0);
}
sumVariadic(1, 2, 3, 4, 5, 6, 7);
// or
let arr = [1, 2, 3, 4, 5, 6, 7];
sumVariadic(...arr);
```

### Typing _this_ =>

declare ur expected `this` type as first parameter
**this takes no argument slot.**
_this is whatever sits before the dot_

```ts
function reverse(this: number[]) {
  return this.reverse();
}
//
reverse.apply([1, 2, 3, 4, 5, 6]);
function useBigCaps(this: string) {
  return this.toUpperCase();
}
useBigCaps.call(`small penis`);
//
function toggle(this: boolean) {
  return !this;
}
toggle.call(true);
//
// this keyword is redundent here since this function can be declared with normal parameter formating
```

**use :**
_Methods on objects. `this` is whatever is before the dot, and a `this` annotation catches the case where the method gets separated from its object._
_APIs that set `this` for you. The caller isn’t you, so you can’t swap in a normal parameter:_

# Function signature =>

`Function` is a broad built-in type that accepts any function and doesn't check parameters or return values.

```ts
const fb: (param: any) => any = (param:any) =>any {
  return param;
};
type Reverse_Numbers = (arr: number[]) => number[];
let reverseThisNumberArrey: Reverse_Numbers = (numberArrey) =>
  numberArrey.reverse();
//invoke :
reverseThisNumberArrey([1, 2, 3, 4, 5, 6, 7]);
//
//
type smallCaps = (smallCappedWord: string) => string;
let useSmall: smallCaps = (word) => word.toLowerCase();
// invoke :
useSmall(`BIG PENIS`);
//
//
type toggleBoolean = (bool: boolean) => boolean;
let toggleToTru: toggleBoolean = (falsy) => !falsy;
// invoke:
toggleTOTrue(false);
```

1. _u dont have to type parameters again after `call signature`_
2. _call signature are just like arrow function with `type` keyword instead o `(var,let,const,..)`_
3. _function call signatures are `type-level` shit and not `value-level`_ **(they can take optional parameter types , rest parameter types , return them and .... , but they cant take defualt values or type values)**

_a function's parameters may be wider than its type's, never narrower, and it can't have more parameters than the type provides._

### full call signature :

```ts
type fn = { ( arg1:type , arg2:type , arg3:type ) :  return type }
```

_or :_

```ts
type fn = {
  (type: boolean): boolean;
  (type: number): number;
  (type: sting): string;
};
```

```ts
type BigToSmall_string = {
  (thisBig: string): string;
};
type BigToSmall_number = {
  (thisBig: number): number;
};
const bigToSmall_string: BigToSmall_string = (thisBig) => thisBig.toLowerCase();
const bigToSmall_number: BigToSmall_number = (thisBig) => thisBig.valueOf() - 1;
```

## contextual typing :

basically when u pass a function inline u dont have to annotate it's type and ts would infere it for u

```ts
function logEachArrMember(arr: string[], f: (word: string) => void) {
  for (let words of arr) {
    f(words);
  }
}
logEachArrMember(
  [`big penis`, `small penis`, `meduim penis`, `circemsized penis`],
  (w) => console.log(w),
);
```

## Overloaded Function Types :

_they let one function take several shape and be called in multiple ways_

```ts
function makeShape(kind: "circle", radius: number): Circle;
function makeShape(kind: "rect", width: number, height: number): Rect;
function makeShape(
  kind: `circle` | "rect", // kind is the union of circle's and rect's parameter type
  w: number, // both overloads take a umber as their second paramter type
  h?: number, // h? , is undifined | number , so fits both circle and rect's parameter type
): Circle | Rect {
  // this return type is wide enough to contain each overload's type
  if (kind === `circle`) {
    return { kind: "circle", radius: w };
  }
  return { kind: "rect", width: w, height: h! }; // this just tells ts , h! is not undifined
}
makeShape("circle", 5); // Circle
makeShape("rect", 4, 6); // Rect
makeShape("rect", 4); // error , rect has to have a third paramter that is a number
```

**the implementation takes the union of all the overloads’ parameters, and returns a type wide enough to contain each overload’s return type.**

_overload lines syntaxt :_

1. overload lines have no body , the last line has the implementation
2. implementation must accept every overload’s `parameters`(input)
   and return a type _wide enough to cover each overload’s return type(output)_
3. in invocation `actual parameter` _are checked top to bottom against overload lines first to match is the determines output type_
4. this syntaxt is best used in functions outside of objects

```ts
function filter(arg: string[], f: (item: string) => boolean): string[];
function filter(arg: number[], f: (item: number) => boolean): number[];
function filter(arg: object[], f: (item: object) => boolean): object[];
function filter(
  param: (string | number | object)[],
  callBck: (item: any) => boolean,
): (string | number | object)[] {
  let result: (string | number | object)[] = [];
  // filter implementation
  return result;
}
```

_decleration-form checks each overload against the implementation signature with loose rules so `string[]` vs `(string|number|...)[] `passes , whereas this wont pass in type-form(without any workaround)_

_type form:_

1. one function is assigned to the whole type
2. it must be assignable to every signature on it's own
3. it's return type has to fit each signature's return type
   _type form vs decleration-form :_
   **the `type-form` is better when the function has to be stored in a varible or used as an object property , `decleration-form`**
   **is for standalone functions**

```ts
type Filter = {
  (arg: string[], f: (a: string) => boolean): string[];
  (arg: number[], f: (a: number) => boolean): number[];
  (arg: object[], f: (a: object) => boolean): object[];
};
const filter = ((
  param: (string | number | object)[],
  callBck: (p: any) => boolean,
) => {
  let result: (string | number | object)[] = [];
  // do filter operation here
  return result;
}) as Filter; // assertion syntaxt is coverd in advanced types
```

### Type-form signature + ...Rest parameters :

_using rest params so diffrent numbers of params pass in invocation()_

```ts
type ABC = {
  (a: string): string[]; // (param1, ...param23: string[]) passes against (a: string)
  (a: string, b: string): string[];
  (a: string, b: string, c: string): string[];
};
const abc: ABC = (param1, ...param23: string[]) => {
  return [param1, ...param23];
};
```

# Generic type parameter :

_A placeholder type used to enforce a type-level constraint in multiple places._

```ts
// fuck me this is so much easier
type Filter = {
  <I, O>(arg: I[], f: (param: I) => boolean): O[];
  // <I,O> is declared here as a generic type , so when ts sees (I,O) ts infers them from actual paramters
};
const filter: Filter = (arg, f) => {
  let result = []!;
  return result;
};
let filterdNum = filter([1, 2, 3, 4, 5], (_) => _ === 1); // I is number[] , and O is also number[]
let filterdString = filter([`a`, `a`, `a`, `a`], (_) => _.includes(`a`)); // I is string[] and O is also string[]
let filterdBoolean = filter([true, false, true, false], (_) => _ === true); //....
```

_or :_

```ts
const filter = <T, O>(param: T[], f: (item: T) => boolean): O[] => {
  let result: O[] = [];
  return result;
};
// same shit diffrent salad
```

## where are generics bound ?

```ts
    type Filter <T> = {
        (param:T[],f:(item:T):boolean):T[]
    }
    const filter : Filter = (param,f)=>{
        let result = []
        return result ;
    } //  error
    const filter : Filter<number|string|object> = (param,f) =>{
        let result : <number|string|object> = []
        return result
    }
    //fine
```

_why?_
_in `Filter <T>` the alias becomes generic and in `type Filter = {<T>(arg: T[], f: (param: T) => boolean): T[];}` the call signature becomes generic_

**a typed parameter stands for exactly one type per-use**
_so:_

```ts
const mapper = <I, O>(param: I[], f: (item: I) => O): O[] => {
  let result: O[] = [];
  // mappin operation
  return result;
  // in this case the input arrey and output arrey can be diffrent types , sice f , does some fuckery to it
};
// will need two generics <I,O>
```

# Generic Type Aliases =>

when u use the generic alias , _u have to explicitly bind a type to it_

```ts
type Filter<T> = {
  (param: T[], f: (item: T) => boolean): T[];
};
let my_filter: Filter<string> = (param, f) => {
  let result: string[] = [];
  // filtering operation
  return result;
};
```
