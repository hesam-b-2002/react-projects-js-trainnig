# The basics :

_. JavaScript only truly provides dynamic typing - running the code to see what happens._
**The alternative is to use a static type system**to make predictions about what the code is expected to do before it runs.

## static type-checking :

_we could have a tool that helps us find these bugs(type-Errors)before our code runs. That’s what a static type-checker like TypeScript does_
**A type-checker like TypeScript uses that information and tells us when things might be going off the rails.**

## non-exception failures :

**TypeScript** _typos,uncalled functions(forgetting paranthesis),basic logic error_

## types for tooling

TypeScript can catch bugs when we make mistakes in our code. , _TypeScript can also prevent us from making those mistakes in the first place._
An editor that supports TypeScript can deliver _“quick fixes”_ to automatically fix errors, _refactorings to easily re-organize code_, and _useful navigation features for jumping to definitions_ of a variable, or _finding all references to a given variable_

## tsc(the TypeScript compiler)

u write `TypeScript` in a `ts` file then run command `tsc fileName.ts` and it shits out a js file with clean written js inside it

## Emitting with errors

there’s a tradeoff on what sorts of things a type-checker finds acceptable. there are scenarios where those checks get in the way.
to make TypeScript act a bit more strictly use the `noEmitOnError`
**commmand=>** _tsc --noEmitError fileName.ts_

## explicit Types

**adding type annotations**

<script>
    function greet(person:string,date:Date){
    console.log(`hello ${person} , today is ${data.toDateString()}`)
    };
</script>

## Erased Types

in ur `ts` file if u write :

<script>
    function greet(person:string){
        console.log(`hello ${person}`)
    }
</script>

the out-put in the js file would be :

<script>
    function greet(person){
        console.log(`hello ${person}`)
    }
</script>

## strictness

ts has a built in strictness dial , the further u turn the dial , the more TypeScript will check for u ,TypeScript has several type-checking strictness flags that can be turned on or off

## nolmplicitAny

Turning on the **noImplicitAny** flag will issue an error on any variables whose type is implicitly inferred as any.

## strictNullChecks

The **strictNullChecks** flag makes handling null and undefined more explicit, and spares us from worrying about whether we forgot to handle null and undefined.
