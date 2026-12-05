**null =>** absence of value

<script>
    function a(arg){
        if(arg){
            return arg
        }
        return null

    }
</script>

**undefined =>** a varible that has not been defined yet

<script>
    function b(){
        return undefined;
    }
</script>

**never =>** the function never finishes normally , will never return

<script>
    function c(arg){
        while(true){
            doSomthing()
        }
    }
</script>

_or_

<script>
    function c(){
        throw Error(`i always throw`)
    }
</script>

**void =>** a function that does not have a return statement

<script>
    function d(){
        let b = a + c
        let c = b + d
    }
</script>

# Formal Parameter Annotations :

_the parameters u give ur function in decleration is `formal parameters` and the ones u give it in invokation is `actual parameters`_**Formal parameters Annotation is mandetory (if ts cant infer their type)and the actual parameters are compared against formal one's types**

**named function**

<script>
    function greet(name:string){
        return 'hello' + name
    }
</script>

**function expression**

<script>
    let greet = function(name:string){
    return 'hello' + name
    }
</script>

**Arrow function expression**

<script>
    let greet = (name:string) => 'hello'+name;
</script>

_if u forget a parameter in invokation or pass the wrong type ts will give u shit about it_

# Optional and Default Parameters :

**optional parameters =>**

<script>
    function greet(name:string,lastName?:string){
        return `hello` + firstName +''+ lastname
    }
</script>

_in invocation if u dont pass the optional parameter it goas through error free , and if pass and paramter it will use the one u passed_

**defult parameters =>**

<script>
    function greet(name:string,lastName:string = 'shitovic'){
        return `hello` + firstName + lastname
    }
</script>

_in invoaction if u dont pass the defult value , greet() uses it's defult one , if u pass a parameter it replaces the defult one_

# Rest operator =>

_we can use rest operator to make the function take any number of arguments_ , **a function can take only one rest parameter and it has to be the last parameter**

<script>
    function sumVariadic(...numbers:number[]){ // how many number u pass to it will be gatherd into one arrey
        return numbers.reduce((total,n)=>total+n,0)
    }
    sumVariadic(1,2,3,4,5,6,7)
    // or 
    let arr =[1,2,3,4,5,6,7]
    sumVariadic(...arr)
</script>

### Typing _this_ =>

declare ur expected this type as first parameter

<script>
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
</script>

**use :**
_Methods on objects. this is whatever is before the dot, and a this annotation catches the case where the method gets separated from its object._
_APIs that set this for you. The caller isn’t you, so you can’t swap in a normal parameter:_

# Function signature =>

`Function` is a broad built-in type that accepts any function and doesn't check parameters or return values.

<script>
    type Reverse_Numbers = (arr:number[]) => number[]
    let reverseThisNumberArrey  : Reverse_Numbers = (numberArrey)=> numberArrey.reverse()
    //invoke : 
    reverseThisNumberArrey([1,2,3,4,5,6,7])
    //
    //
    type smallCaps = (smallCappedWord : string) => string
    let useSmall : smallCaps = (word) => word.toLowerCase()
    // invoke :
    useSmall(`BIG PENIS`)
    //
    //
    type toggleBoolean = (bool:boolean) => boolean
    let toggleToTru : toggleBoolean = (falsy) => !falsy
    // invoke:
    toggleTOTrue(false)
</script>

1. _u dont have to type parameters again after `call signature`_
2. _call signature are just like arrow function with `type` keyword instead o `(var,let,const,..)`_
3. _function call signatures are `type-level` shit and not `value-level`_ **(they can take optional parameter types , rest parameter types , return them and .... , but they cant take defualt values or type values)**

## contextual typing :

basically when u pass a function inline u dont have to annotate it's type and ts would infere it for u

<script>
    function logEachArrMember(arr:string[],f(word : string)=>void){
        for(let words of arr){
            f(words)
        }
    }
    logEachArrMember([`big penis`,`small penis`,`meduim penis`,`circemsized penis`,],(w)=>console.log(w))
</script>
