function makechai(type:string,cups:number){
    console.log(`Making ${cups} cups of ${type}`);
    
}
makechai ("Masala",2)

function getChaiPrice():number{
    return 25
    // return "25 Rs." This is not valid bcz we need strict number type for it 
}

function makeOrder(order:string){
    if(!order) return null
    return order
}


/******** Logger function ********/

function logChai():void{
    console.log("Chai is ready");
    // It doesnt return any type of value
}


/******* Optional and Default Parameter ******/


function orderChai(type?:string){
    // type is optional here i.e. if string comes or not no issue 
}

function orderChai1(type:string ="Masala"){
    // It tells if we give a value in return good or else we have a default type and value 
}

function Teacreate(order:{
    type:string;
    sugar:number;
    size:"small"|"large";
}): number{
    return 4;
}

