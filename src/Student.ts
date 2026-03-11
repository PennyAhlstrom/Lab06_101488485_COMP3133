export default class Student{
    studentID : number // Can use a constructor to initialize later..
    firstName : string
    lastName : string = "NA" // .. or use a default value
    percentage : number = 0.0

    // Class properties must be initilaized either with default value or using constructor

    constructor(studID : number, firstName : string, lastName : string = "NA", percentage : number = 0.0) {
        this.studentID = studID
        this.firstName = firstName
        this.lastName = lastName
        this.percentage = percentage
        // lastName and percentage have deafult values
        // so those can be specified in the constructor or not, 
        // if not the default values are used
    }

    showStudentDetails(){
    console.log("\nStudent ID : ", this.studentID);
    console.log("Name : ", this.firstName, " ", this.lastName);
    console.log("Percentage : ", this.percentage, "\n");
    }

}

