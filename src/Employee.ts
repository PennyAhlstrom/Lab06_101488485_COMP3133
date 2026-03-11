import IPerson from "./IPerson";

export default class Employee implements IPerson{
    
    // public property - default access - can be accessed everywhere in the app
    firstName: string;
    lastName: string;

    // readonly - cannot be modified once initilized

    readonly empID : number

     // private properties cannot be accessed outside of this class, not even in the cild class
    private department : string
    
    // protected property - can be accessed in class and in child class (but nowhere else)
    protected salary : number

    constructor(empId : number, fname : string, lname: string, department: string, salary : number = 0.0){
        this.firstName = fname
        this.lastName = lname
        this.empID = empId
        this.department = department
        this.salary = salary
    }

    showDetails(): void {
        console.log("\n Employee information -----");
        console.log("Name : ", this.firstName, " ", this.lastName);
        console.log("Employee ID : ", this.empID);
        console.log("Department : ", this.department);
        console.log("Salary : $", this.salary);
    }

    getDepartment() : string{
        return this.department
    }
    
}