const chai ={
    name: "masalachai",
    price : 20,
    isHot: true
}


// {
//     name: string;
//     price : number;
//     isHot: boolean
// }

let tea:{
    name: string;
    price: number;
    isHot: boolean;
}

tea = {
    name: "Ginger tea",
    price: 25,
    isHot :true
}

type Tea ={
    name: string,
    price: number,
    ingredients: string[]
}

const adrakChai: Tea ={
    name:"Adrak Chai",
    price: 25,
    ingredients:["ginger","teaLeaves"]
}

type Cup ={size:string}

let smallCup: Cup= {size: "200ml"}

let bigCup ={size: "500ml", material:"steel"}

smallCup =bigCup // no issues, since there is the bare minimum condition satisfied 

type Brew ={brewTime :number}

const coffee ={brewTime: 5, beans: "Kerala"}
const chaiBrew: Brew = coffee

type User ={
    username:string;
    password:string
}
// const u: User ={
//     username:"ayushakd",
// } Here password is missing, hence error will be shown. i.e. if we add extra properties in it it wont cause issue but the bareminimum values defined must be satisfied 

const u: User ={
    username:"ayushakd",
    password: "akd@26"
} 

type Item={name:string, quantity:number}
type Address ={street: string, pin: number}

type Order ={
    id:string;
    items: Item[];
    address: Address
}

/******* We define an object in a way but we ue it in several ways  ******/

type Chai ={
    name:string;
    price:number;
    isHot:boolean
}

// This partial update makes the Updates in the data type (here it is chai) as optional changes i.e. if no values are passed on to be changed then it is treated as optional and causes no issues 


const newChai= (updates:Partial<Chai>)=>{
    console.log("updating chai with",updates);  
}
 
newChai({price:25})
newChai({isHot: false})
newChai({})

type TeaOrder={
    name?:string;
    quantity?: number
}

const placeOrder =(order: Required<TeaOrder>)=>{
    console.log(order);  
}

// Here updates need both the properties to be changed 
placeOrder({
    name:"IceTea",
    quantity:2
})

type Tea1 ={
    name:string;
    price:number;
    isHot:boolean;
    ingredients:string[]
}

// Picks the properties in which we have to give updates or changes
type  BasicChaiInfo =Pick<Tea1, "name"|"price">;

const ChaiInfo: BasicChaiInfo ={
    name: "Lemon Tea",
    price: 30
} 

type Teanew ={
    name:string;
    price:number;
    isHot:boolean;
    ingredients:string[]
}

// We need to omit/remove the property we dont need to show 
type publicChai = Omit<Teanew,"ingredients">;



