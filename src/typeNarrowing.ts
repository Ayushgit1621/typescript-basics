function getChai(kind:string| number){
    if(typeof kind ==='string'){
        return `Making ${kind} chai...`
    }
    return `Chai order : ${kind}`
}

// When we do type narrowing, we get the suggestions and useful for the custom types specified for the usecases

// Finding truthiness : i.e. if msg exist then this and if not then the default 

function serveChai (msg? : string){
    if(msg){
        return `Serving ${msg}`;
    }

    return `Serving default masala chai`;
}


// Using exhaustive checks 

function orderChai(size: "small"| "medium"|"large"| number){
    if(size==="small"){
        return `small cutting chai...`
    }
    if(size==="medium" || size === "large"){
        return `make extra chai`
    }

    return `chai order #${size}`
}

class Kulhadchai {
    serve(){
        return `Serving kulhad chai`
    }
}

class Cuttingchai{
    serve(){
        return `Serving cutting chai`
    }
}

function serve (chai: Kulhadchai | Cuttingchai){
    if(chai instanceof Kulhadchai){
        return chai.serve();
    }
}

// Type-gaurd checking for custom type 
// Here OrderChai is a type

type OrderChai = {
    type: string
    sugar: number
}

function ischaiOrder (obj:any): obj is OrderChai{
    return (
        typeof obj === "object" &&
        obj !== null &&
        typeof obj.type === "string" &&
        typeof obj.sugar === "number"
    )
}

function isChaiServe (item:OrderChai | string){
    if(ischaiOrder(item)){
        return `Serving ${item.type} chai with ${item.sugar}`
    }
    return `Serving custom chai: ${item}`
} 

type MasalaChai = {type:"masala"; spicelevel: number}
type GingerChai = {type:"ginger"; amount: number}
type ElaichiChai = {type:"elaichi"; aroma: number}

type Chai = MasalaChai | GingerChai | ElaichiChai

function MakeChai(order:Chai){
    switch (order.type){
        case "masala":
            return `Making Masala Chai`
            break;
        case "ginger":
            return `Making Ginger Chai`
            break;
        case "elaichi":
            return `Making Elaichi Chai`
            break;
    }
}

function brew(order: MasalaChai| GingerChai){
    if("spicelevel" in order){
        return `Brewing Masala Chai`
    }
}

// Using unknown type 

function isStringArray(arr:unknown): arr is string[]{
    // We have given a type on once used  
}