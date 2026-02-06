//typescript supports oops concepts such as classes , inheritance,interfaces and access modifiers
// Example of a class with properties and methods
class Person {
    protected name: string; // protected access modifier
    protected age: number; // protected access modifier
    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }   
    public introduce(): void { // public access modifier
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
}
const person1 = new Person("Alice", 30);
person1.introduce(); // Output: Hello, my name is Alice and I am 30 years old.
// Inheritance example
class Employee extends Person {
    private employeeId: number;
    constructor(name: string, age: number, employeeId: number) {
        super(name, age); // calling the parent class constructor
        this.employeeId = employeeId;
    }
    public work(): void {
        console.log(`${this.name} is working with employee ID: ${this.employeeId}`); // Error: Property 'name' is private and only accessible within class 'Person'.
    }
}
const employee1 = new Employee("Bob", 28, 101);
employee1.introduce(); // Output: Hello, my name is Bob and I am 28 years old.
// employee1.work(); // This will cause an error due to access modifier restriction
// Interface example
