//typed function in javascript
function addNumbers(a:number,b:number):number{
    return a+b;
}
const sum = addNumbers(2,5);
console.log(`The sum is: ${sum}`);

//another type function with string parameters
function greet(name:string):string{
    return 'Hello,${name}';
}
//using arrow function
const greetArrow = (name:string):string=>{
    return 'Hello , ${name}';
}
//optional parameter just like in javscript we can have optional parameters in type script functions
function introduce(name: string, age?: number): string {
    if (age) {
        return `Hello, ${name}! You are ${age} years old.`;
    } else {
        return `Hello, ${name}!`;
    }
}
// use case of optinal prameter is  while calling a function we may or may not provide that parameter
console.log(introduce("Alice", 25));
console.log(introduce("Bob")); // without age parameter
// Default parameter
function multiply(a: number, b: number = 2): number {
    return a * b;
}