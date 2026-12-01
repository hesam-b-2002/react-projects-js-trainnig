# The basics :

**Normally** code is parsed by compiler into AST(abstract syntaxt tree) which is then , complied into byte-code and then is evaluted by runtime.
**in TypeScript** code is complied into AST by TSC(the TypeScript compiler),then is typeChecked by tsc,then compiled into JavaScript , so when _TSC_ is complied into js , _the engine(compiler+runtime) wont look at the types and they are only used for typeChecking and won't affect the generated output_
_. JavaScript only truly provides dynamic type binding - running the code to see what happens._
**The alternative is to use a static type system**to make predictions about what the code is expected to do before it runs.

<script>
    // Annotations :
    const a : string = 'hello' // a is a string
    const b : number = 124     // b is a number
    const c : booolean[] = [true,false,true]  // c is an arrey of booleans
</script>

## static type-checking :

_we could have a tool that helps us find these bugs(type-Errors)before our code runs. That’s what a static type-checker like TypeScript does_
**A type-checker like TypeScript uses that information and tells us when things might be going off the rails.**

## non-exception failures :

**TypeScript** _typos,uncalled functions(forgetting paranthesis),basic logic error_

## types for tooling

TypeScript can catch bugs when we make mistakes in our code. , _TypeScript can also prevent us from making those mistakes in the first place._
An editor that supports TypeScript can deliver _“quick fixes”_ to automatically fix errors, _refactorings to easily re-organize code_, and _useful navigation features for jumping to definitions_ of a variable, or _finding all references to a given variable_

## tsc(the TypeScript compiler)

u write `TypeScript` in a `ts` file then run command `tsc fileName.ts` and it shits out a js file with cleanly written js inside it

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

the output in the js file would be :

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

# Ts Configuration file =>

<script>
    {
}
"compilerOptions": {
"lib": ["es2015"], // which API ur using
"module": "commonjs", // which module should tsc complie to 
"outDir": "dist",  // which folder should tsc put ur js generated code in
"sourceMap": true, 
"strict": true, // be as strict as possible in typechecking
"target": "es2015" // which js version should tsc complile to
},
"include": [ 
    //which folder should Tsc look for ur ts files
"src"
]
<script/>
