# Types =>

## never :

**`never` is the bottom type. That means it is assignable to every other type, but no type is assignable to never**

<script>
    type n = never 
    let m : n = 12 // error , never accepts nothing there is no value it could hold
    let o : string = n //  never has no value so there is no value that could fail to fit , it passes against every type 
</script>

## unknown vs any :

<script>
    let m: any = 5
let n: number = m // fine

let o: unknown = 5
let t: number = o // error
</script>

this represents the diffrence between the two types , they both betray a broad type of shits , but `any` is assignable to everything while unknown is only assignable to `any` and `unknown  `
_with `any` u can carry on and do ur operations_

<script>
    let m: any = 5
    let n : any = []
    let n : any = m // fine 
    let L = m + n  //fine , type is any 
    let o: unknown = 5
    let p : number = 10
    o + p = //error
</script>

_so to do any operation with `unknown` u need to refine it (narrow it down)_

<script>
    let a : unknown = 5
    let b = 10 
    let c = a + b //error since a in unknown and b is explicitally a number 
if(typeof a === `number` ){
    let d = a + b // number 
}
// u have to prove to ts that what ur doing is safe and the value of `unknown` is of a more specified subtype using (typeof,instanceof,...) or other type quary or type guard
</script>

## Boolean :

<script>
let d: boolean = true // boolean 
const d  = true // type : true , ts narrows it down to true
let e: true = true // true , the type is true   
let f: true = false //Error : type false is not assignable to true
</script>

_This feature is called `literal types`. limitin possible type of e and f from boolean to spicifically true/false_

## objects :

`object` is a little narrower than any , but `object` does not tell u about the values it discribes , jsut that it is an `object` and not null

<script>
    let a: {
  b: number;
  c?: string;
  [key: number]: boolean;
};
a = { b: 1 }; // b is a number , c is optional
// and [key : number] : boolean means : the key type has to be a number and it's value type has to be a boolean
a = { b: 1, 10: true }; // key is a number type and it's value is a boolean type
a = { b: 1, c: `1` }; // fine
a = { b: 1, 10: "string" }; // type sting is not assignable to boolean

</script>

_[key: number] : boolean , is an index signature , u use it when u dont know what the key is and how many of it ur gonna have so :_`a = { b: 1, c: 'a', 10: true, 12: false, 14: true, 16: false };` _is valid_

**readonly** : another modifire , marking the field , so u can not assign anything to it after initial assignment :

<script>
    let a : {readonly firstName : string} = {firstName : 'abby'}
    a.firstName = 'abbey with an e ' // error
</script>

## Type aliases :

_just like `(let,var,const,..)` u can declare varibles that point to a type_

<script>
    type age = number
    type person : {name:string , Age : age}
</script>

_u cant declare them twice ,they are block scoped and folow js scope rules_

## Union and Intersection :

_Unoion_ is the sume of things
_Intersection_ is the set of values that satisfies both types

**Union =>**

<script> 
    type loading = 'loading'
    type success = 'success'
    type error = 'error'

    type Status =  loading | success | error

    let state : Status = 'success' // fine , can be either of those things 
</script>

**Intersection =>**

<script>
    type ageTag = {age:number}
    type nameTag = {name:string}

    type id : ageTag & nameTag 
    let preson : id = {age:20,name:'some-shit'} // fine 
    let person : id = {name:'some-shit'} // error age is missing
</script>

## Arreys =>

_rule of thumb : arreys should contain one type of shit , (homogeneous)_ but they can contain multiple types

<script>
    let a = ['a','b','c']  // type : string[]
    let b = [1,2,3] // type : number[]
    let c = ['a',2,'c'] // type : (string | number)[]
    let d = [] // type : any[]
 </script>

_an arrey's type can remain `any` untill it leaves the scope it was defined in_

<script>
    function makeAnArrey(){
        let a = [] // type : any[]
        a.push('a') // type : string[]
        a.push(1) // type : (string | number)[]
        return a ;
    }
    let arr = makeAnArrey()  //  type : (string | number) []
    arr.push(true) // error 
    // this arrey can't be expanded anymore
</script>

## Tuples =>

**Tuples** are a subtype of arreys , but they have a fixed length where each index holds a spedific known `type` explicitly typed:

<script>
    let tuple : [ string , number, boolean ] = ['a',2,true]
</script>

_they can also have optional values_

<script>
    let tuple : [number,number,number?] = [1,2] // this is fine 
    let tuple : [number,number,number?] = [1,2,3] // this is fine too 
    let tuple : [number,number,number?] = [1,2,3,4,5,6,7,8] // this is wrong
</script>

_a `Tuple` has a fixed length an `Arrey` doesn't , so this is valid :_

<script>
    let tuple : [number[],number[],number[]] = [[1,2,3,4,5,6,7,9],[1,2,214,12,125,152,125],[1,2,124,124]] // this is fine 
    // tuple has a specified length of type number[] , which have unspecified length
</script>

_a `Tuple`'s rest elemnts =>_

<script>
   // rest element: 2 numbers, then any number of extra numbers, all in one flat list
let a: [number, number, ...number[]] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 10]

// rest can be empty
let b: [number, number, ...number[]] = [1, 2]
// is is the unRest version of a 
//but they are NOT the same thing nor interchangeable: exactly 3 elements, the third is an array of numbers
let c: [number, number, number[]] = [1, 2, [3, 4, 5, 6, 7, 8, 9, 0, 10]]

let d: [number, number, number[]] = [1, 2]
// error: needs exactly 3 elements, the third element is required
    
</script>
