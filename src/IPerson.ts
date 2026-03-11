// Interface
export default interface IPerson{
    firstName : string
    lastName : string

    showDetails() : void
    
    //Interface methods cannot have a body - only a signuture line - what it needs not how it does it
    // showDetails() : {
    //     console.log(`firstname : ${this.firstName}`);
    // }
}