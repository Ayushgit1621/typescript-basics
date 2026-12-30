const chaiFlvrs:string[] = ["Masala","Adrak"]
const chaiPrice:number[]= [10,20]

const rating : Array <number> =[4.5,5.4]

type Chai ={
    name:string;
    price:number
}

/************* Array of objects *********/

const menu: Chai[] =[
    {name:"Adrak",price:15},
    {name:"Masala",price:20},
    {name:"Iced",price:45},
]
menu.push({name:"Lemon",price:25}) // This is feasible 

/************* readonly Array *********/

const cities: readonly string[] =["Delhi","Jaipur","Lucknow"]
// cities.push("Pune") This is not possible since the cities is read only 

/******** Multi-dimesional Arrays *****/

const table : number [][] =[
    [1,2,3],
    [4,5,6]
]

/******* Tuples  ********/
// Are same as arrays but with some strict type rules to be followed and in the correct order 

let ChaiTuple:[string,number];
ChaiTuple =["Masala",20]
ChaiTuple =["Iced", 35]

// cant be stored as ChaiTuple =[35,"Iced"]

let userInfo:[string,number,boolean?]

userInfo =["Ayush",100]
userInfo =["Akd",200, true]

/*********** readonly tuples ***********/

const location: readonly [number,number]=[28.33,64.88] // This value cant be changed since it being readonly

const chaiItems:[name:string,price:number]=["Adrak", 20]

// let t: [string, number] =["chai",10]
// t.push("extra") This can add extra values in the tuples 


// to give multiple entries here 
/** const chaiItems:[name:string,price:number]=[["Adrak", 20] ] 
 * chaiItems.push(["Iced",40])
*/

/*********** enum ***********/
// It restricts the choices in the softeare here


enum Cupsize{
    SMALL,
    MEDIUM,
    LARGE
}

const size = Cupsize.LARGE

enum status{
    PENDING =100,
    SERVED, //101
    CANCELLED//102
} // enum gets values automatically depending upon the values defined before them 

// To avoid these either we dont give any value to any of the enums, or else we do give it in the string format 

enum chaitype{
    MASALA ="masala",
    GINGER ="ginger"
}

function makeChai(type: chaitype){
    console.log(`Making ${type}`); 
}

makeChai(chaitype.GINGER) // values can be taken only from the available enums 

/********* HETROGENEOUS enums (random values) *********/
// usually we dont declare or use such type of enums, still they are not wrong syntactically 

enum RandomEnum {
    ID=1,
    NAME="chai"
}

/******** we can keep enums const, so that we cant change the values further *******/

const enum Sugars{
    LOW =1,
    MEDIUM=2,
    HIGH // gets assigned 3 automatically 
}

const s =Sugars.HIGH;
console.log(s);





