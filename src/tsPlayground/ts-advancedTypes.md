# Advanced Types

## Subtypes and Supertypes :

### subtype :

_if `B` is a subtype of `A` then u can use `B` where-ever `A` is requierd_

1. `Arrey` is subtype of `object`
2. `Tuple` is subtype of `Arrey`
3. everything is subtype of `Any`
4. `Never` is subtype of everything

### supertype :

_if u have types `A` and `B` , and `B` is a supertype then u can use `B` safely where-ever `A` is required_

1. `Arrey` is a supertype of `Tuple`
2. `object` is a supertype of `Arrey`
3. `any` is a supertype of everything
4. `never` is a supertype of nothing

### variance :

> **variance describes how a generic or a function behaves when the type inside it is swapped for a subtype or a supertype**

#### Function variance

> function A is subtype of function B , if it has the same or lower arrity(number of params) :
> function A's `this` is either not specified or is a `supertype` of B's `this` type
> A's parameter types are a `supertype` of B's parameter type
> A's return type is a `subtype` of B's return type

```ts
type a = {
  id: `a`;
  name: `a`;
};
type B = {
  (
    this: `B`,
    param1: string,
    param2: string[],
    param3: a,
  ): (string | undefined)[];
};
type A = {
  (
    this: string,
    param1: string | boolean,
    param2: (string | number)[],
    param3: { id: string; name: string },
  ): string[];
};
type Bf = {
  (param: B): B;
  // the param:B , cant be param : A , when i use type Bf
  // return B can be   return A , since A is a subtype of B
};
type Abf = {
  (param: A): B;
  // return B can be  A in use
  // param A can be  param B since B is a supertype
};
type Baf = {
  (param: B): A;
  // retrun A cant be  return B in use
  // param B cant be  param A , since A is a subtype
};
```

_subtype :_ :<
_supertype :_ :>

1. **Invariance** : u want exactly `T`

```ts
//Invariance
type invariance<T> = (param: T) => T;

declare let i1: invariance<source>;
declare let i2: invariance<target>;

i1 = i2; // ERROR: parameter, right's (target) must be >: left's (source), but target <: source
i2 = i1; // ERROR: return, right's (source) must be <: left's (target), but target <: source
```

1. **Covariance** : u want` :<T`

```ts
//Covariance:
type covariance<T> = () => T;

declare let source: covariance<target>;
declare let target: covariance<source>;

source = target; // ERROR: right's return (type source) must be <: left's return (type target), but target <: source
target = source; // OK: right's return (type target) <: left's return (type source)
```

1. **Contravariance** : u want `:>T`

```ts
//Contravariance
type contravariance<T> = (param: T) => {};

declare let s: contravariance<source>;
declare let t: contravariance<target>;

s = t; // ERROR: right's param (type target) must be >: left's param (type source), but target <: source
t = s; // OK: right's param (type source) >: left's param (type target)
```

1. **Bivariance** : u okay with `:<T` or `:>T`

```ts
//Bivariance (method syntax)
type bivariance<T> = { m(param: T): void };

declare let b1: bivariance<source>;
declare let b2: bivariance<target>;

b1 = b2; // OK, but unsafe: parameters are checked in both directions
b2 = b1; // OK
```

## type widening :

when u declare a varible in a way that it could be mutated later (kweyword:var,let,..) , the type of that varible is widend from it's literla value type to it's base type:

```ts
let a = `a`; //type : string
```

### const keyword :

`cosnt` keyword opts ur type out of widening and recursively marks it's member as readonly

```ts
const a = [`a`, [`a`]]; // [readonly a:string ,[readonly a:String ] ]
```

### freshness :

_a fresh object literal is the type `ts` infers from an object litera_
_if object literal uses type assertion or is stored in a varible , it's no longer fresh_

```ts
let A = { a: `a`, extra: 1 };
```

1. {a:`a`} type is fresh
2. `A`'s type is inferred as the regular { a: string; extra: number }
3. {a:`a`} is no longer fresh

```ts
type A = { a: string };
let a: A = { a: `a`, extra: 2 }; // error , { a: `a`, extra: 2 } is fresh , is excess property checked against A fails and errors
let b = { a: `a`, extra: 1 }; // created , stored and no longer fresh
let c: A = b; // be is not fresh no excess check is done
```

_The type TypeScript infers for an object literal expression is fresh. A fresh type is checked for excess properties when it meets a_ _typed target (an annotated variable, a function argument, a declared return type). When its type is stored in an unannotated_ _variable, comes out of a function with an inferred return type, or is asserted, the regular type is used instead and no excess check happens._

￼

### Discriminated union types

_a union of object types that share a property whose type is a different literal type in each member narrows the whole object to the matching member._

```ts
type mouse = {
  type: `mouse event `;
  value: [number, number];
  tag: HTMLElement;
};
type keyboard = {
  type: `keyboard event `;
  value: string;
  tag: HTMLInputElement;
};

type Events = mouse | keyboard;

function handler(event: Events) {
  switch (event.type) {
    case ` mouse event `:
      event.type; //[number, number]
      event.tag; //HTMLElement
    case `keyboard event`:
      event.value; //string;
      event.tag; //HTMLInputElement;
    default : ...
  }
}
```

## exhaustiveness checking

_makes sure u coverd all ur cases_

.....

### The keying-in operator(look up types) :

_to drive a type from an existing type :_

```ts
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

type FriendList = APIResponse[`user`][`friendList`];
type Count = FriendList[`count`];
type Friends = FriendList[`friends`];
// use brackegt notation , to get a type nested inside another type
// You can key in to any shape (object, class constructor, or class
// instance), and any array
```

### The keyof operator

_to get all of an object keys to a union of string literals types_

```ts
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
type FriendList = keyof APIResponse[`user`];
// is a union of APIResponse keys : user-id ,friendList
type FriendListKeys = keyof APIResponse[`user`][`friendList`];
// is a union of user's keys string literals  : user-id ,friendList
```

### Record type :

_`ts` has a built in record type that describes an object as map from somthing to som other shit_
_enforces that an object has a specific set of keys_

**Record Type** vs **Object's Index Signature** :
_with regular index signature the keys can only be constrained to strings , numbers , symbols , but with record type they can be constrained to subtypes of string , number_

**_named properties_**:

```ts
let keys = { a: number };
let k: keys = {}; // error key a is requierd
let k: keys = { a: 12 }; // fine
```

**_index signature_**:

```ts
let keys = { [ key : string ] : number };
let k:keys = {} // fine
let k:keys = { a : 12 } // fine

```

**_Record type_**:

````ts
type keys = Record<`K` | `V`, string>;

let k: keys = {
  K: `k`,
  V: `v`,
}; // fine


let k: keys = {
  K: `k`,
}; // error : property V is missing

let k: keys = {
  K: 12,
  V:12
}; // error : type number is not assignable to string

// if :
type keys = Record<`K` | `V`, string | number >;

let k:keys = {
  K:12 ,
  V:`v`
} // fine
```

_An index signature describes an open set of keys of one kind (string, number, symbol, or a template-literal pattern), so no particular key is required. Record<K, V> is a mapped type whose <K> can be a union of literals, which gives a closed set where every key is required and unlisted keys are errors._
````

### Mapped types :

_let's you map over key value types in an object_

```ts

{ [K in keyof T]:   T[K]          }   // copy the type

{ [K in keyof T]?:  T[K]          }   // all optional       (Partial<T>)

{ [K in keyof T]-?: T[K]          }   // all required       (Required<T>)

{ readonly [K in keyof T]: T[K]   }   // all readonly       (Readonly<T>)

{ [K in keyof T]:   T[K] | null   }   // change the value type

```

_With in `keyof T` , existing modifiers are copied. The result keeps readonly and `?` from `T` unless you add or remove them. That is why `-readonly `and `-? `have an effect. ith another key union (like Record), nothing is copied._

```ts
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
```
