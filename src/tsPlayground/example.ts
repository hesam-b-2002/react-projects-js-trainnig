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
