type ChaiOrder={
    type:string;
    sugar: number;
    strong: boolean;
};
// the signature of the data is used multiple times to be accessed easily 

function makeChai(order: ChaiOrder){
    console.log(order);   
}

function serveChai(order:ChaiOrder){
    console.log(order);
    
}

type TeaRecipie ={
    water: number;
    milk: number;
};

/*  Class incorrectly implements the interface TeaRecipie */

class MasalaChai implements TeaRecipie{
    water=100;
    milk =50;
} // but no error comes here, it works fine 


interface Cupsize {
    size: "small"| "large"
}

class Chai implements Cupsize {
    size: "small" | "large" = "large"; // by default the value of size is large (can be of only two types of value s/l)

}// means Cupsize must be interface cant work as type since we used the custom types not the pre-defined ones 

interface Response {
    ok: boolean

}

class myResponse implements Response {
    ok:boolean =true ;
}

/*********  Union  ********/
// t can be of only these three values possible 

type Teatype = "masala"|"ginger"|"lemon" // these are literal types (fixed values)

function orderChai (t:Teatype){
    console.log(t);  
}

/****** Intersection  ********/

type BaseChai ={teaLeaves:number}
type Extra = {masala:number}

type finalChai = BaseChai & Extra

const cup : finalChai ={
    teaLeaves: 2,
    masala:1
}


/***** Optional Values ******/
type User ={
    username:string;
    bio?: string;
}

const u1: User ={username:"Ayush"}
const u2: User ={username: "AyushD", bio:"AyushD.ai"}


/***** Readonly Values ******/

type Config={
    readonly appName: string
    version: number
}

const cfg: Config ={
    appName : "Akd",
    version : 1.0
}

// since the appName is readonly
//  cfg.appName ="Chaiakd"