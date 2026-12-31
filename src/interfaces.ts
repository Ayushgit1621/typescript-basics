interface Chai {
    flavour:string,
    price:number,
    milk?:boolean
}

// types and interfaces are interchangeable in most cases but they differ in their use cases 

//They define the structure of the object, they do not generate JS code 

const masala:Chai ={
    flavour:"masala",
    price: 35
}

interface Shop{
    readonly id: number,
    name: string
}

const s:Shop ={
    id:1, name: "Chai Cafe"
}
// s.id =2 this is wrong since it is just readonly


interface discountCalc {
    (price: number):number
}

const apply50: discountCalc =(p)=> p*0.5
console.log(apply50(2000));

interface Teamachine {
    start(price:number):void;
    stop():void
}

const machine:Teamachine ={
    start (){
        console.log("start"); 
    },
    stop(){
        console.log("stop");
        
    }
}

/********* Index Signature **********/

interface ChaiRatings{
    [flavour:string]: number
}

const ratings:ChaiRatings ={
    masala:4.5,
    ginger:4.2
}

/********* Libraries and System code   **********/

interface User{
    name:string
} // This interface came from a library 

interface User{
    age:number;
} // we created a separate interface 

const u:User ={
    name:"Ayush",
    age:21
}
// For u here both the interfaces merge and then used, now we need to satisfy the properties of both the interfaces  

interface A {a:string}
interface B {b:string}

interface C extends A,B{}
// means C follows the properties of both the A and B