let response:any ="42" ;

// This is forcefull type assertion in the paranthesis 

let numericLength: number = (response as string).length

type Book = {
    name: string
}

let bookString = '{"name":"who killed shastri"}';

// this above bookString is stored in the local storage (which is in the form of string)

// If we not give the forcefull annotation then it is not gauranteed that the type of the bookString after JSON parsing is of String type

let bookObject =JSON.parse(bookString) as Book;
console.log(bookObject.name);


/******** Input Elements  ********/

// Type assertion 

const inputElement= document.getElementById("username") as HTMLInputElement

/********** Unknown and any **********/

let value: any

value ="chai"
value =[1,2,3]
value =2.5
value.toUpperCase()

let newValue: unknown

newValue ="Chai"
newValue =[1,2,3]
newValue =3.4
// newValue.toUpperCase() not possible with the type unknown, we cant just do anything with the value 

if(typeof newValue ==="string"){
    newValue.toLowerCase();
}

/**** Try and Catch Block  *******/

try{

} catch (error){
    if(error instanceof Error){
        console.log(error.message);
    } 
       console.log("Error", error); // error is an unknown type of variable by default       
}

const data:unknown ="Ayush is in Btech"

const strData: string = data as string

/**** Never data type *******/

type Role ="admin" | "user"

function redirectBasedOnRole(role:Role):void{
    if(role==="admin"){
        console.log("Redirecting to admin dashboard");  
        return;     
    }
    if(role==="user"){
        console.log("Redirecting to user dashboard");  
        return;     
    }
    role; // this value has to be not accessed in the case (Hence it is of never type) see in example below
}

// type Role1 ="admin" | "user" | "superadmin"
// function redirectBasedOnRole1(role1:Role1):void{
//     if(role1==="admin"){
//         console.log("Redirecting to admin dashboard");  
//         return;     
//     }
//     if(role1==="user"){
//         console.log("Redirecting to user dashboard");  
//         return;     
//     }
//     role1; // here its type comes to be superadmin
// }

function neverReturn():never {
    while(true){}
}
// this function has no end point
