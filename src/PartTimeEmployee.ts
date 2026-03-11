// import Employee from "./Employee";

// export default class PartTimeEmployee extends Employee{
//     // Get all functions and behavious from employee class - but can override these
//     showDetails(): void {
//         super.showDetails()
//     }

//         hoursWorked : number
//         hourlyRate : number

//         // Need all parameters the parent class needs as well as the parameters that the child class need
//         constructor()
        
//         protected getSalary() : number{
//             // Protected property in empoyee class - accessible here in child class
//             this.salary = this.hourlyRate * this.hoursWorked
//             return this.salary
//         }


  

// }

import Employee from "./Employee";

export default class PartTimeEmployee extends Employee{

    hoursWorked : number
    hourlyRate : number

    constructor(
        empId : number, 
        fname : string, 
        lname: string, 
        department: string,
        hours : number,
        rate : number,
        salary : number = 0.0,
    ){
        super(empId, fname, lname, department, salary)

        this.hourlyRate = rate
        this.hoursWorked = hours

        this.getSalary()
    }

    protected getSalary() : number{
        this.salary = this.hourlyRate * this.hoursWorked
        return this.salary
    }

    //overriding function from the parent class
    showDetails(): void {
        super.showDetails()
        console.log("hourly rate : $", this.hourlyRate);
        console.log("hours : ", this.hoursWorked);
    }
}