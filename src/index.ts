import Employee from "./Employee";
import PartTimeEmployee from "./PartTimeEmployee";
import Student from "./Student" // These were autoimported when the object was created

console.log("Week 9 - TypeScript Overview");

console.log(`Student class ------ \n`);

let s1 = new Student(101, "Mariana");
s1.showStudentDetails();

let s2 = new Student(102, "Julie", "Smith", 35.0)
s2.showStudentDetails();

// TypeScript is a statically/strictly typed language
// Take care of it in the property declaration
// If you are unsure then use type any - any type of value can be assigned
// You are opt-out of of type checking

let n1 : number = 30
n1 = 24
// error - mismatched types
// n1 = "hello"

let v1 : any
v1 = 10
v1 = 3.4
v1 = "hello"
v1 = null
v1 = undefined


let E1 = new Employee(101, "Jane", "Doe", "Sales", 60000)
E1.showDetails()

// empID is read only property - cannot be reassigned
// E1.empID = 102
console.log("Emp Id for E1 : ", E1.empID);

// Error - department is private within Employee class 
//console.log("Department for E1 : ", E1.department);

console.log("Department for E1 : ", E1.getDepartment());

// Error - salary is protected within Employee class
//console.log("Salary for E1 : ", E1.salary);

console.log("\nPartTimeEmployee ---------" );

let PTEmp1 = new PartTimeEmployee(102, "John", "Doe", "IT", 40, 35.0)
PTEmp1.showDetails();

